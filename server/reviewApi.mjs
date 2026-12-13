/**
 * Product reviews: sellers' new products, and changes to them, wait here until the store owner
 * approves them. Only accounts marked as owner (npm run make-owner) can use it.
 *
 *   GET  /api/reviews         products waiting for a decision, oldest first
 *   POST /api/reviews/:id     { decision: 'approve' | 'reject', note, changedAt }
 */
import { requireAccount } from './accountApi.mjs';
import { query, transaction } from './db.mjs';
import { emailReviewDecision } from './email.mjs';
import { deleteImages, unusedImages } from './shopApi.mjs';
import { ApiError, apiHandler, readChange, sendJson, text } from './shared.mjs';

const toReview = (row) => ({
  id: row.id,
  slug: row.slug,
  shop: { id: row.shop_id, name: row.shop_name, whatsapp: row.shop_whatsapp, email: row.shop_email },
  product: { ...row.details, stock: row.stock },
  /** The version customers see now, or null if the product isn't on the store yet. */
  live: row.live_details,
  changedAt: row.changed_at.toISOString()
});

const listReviews = async () =>
  (
    await query(
      `select p.*, s.name as shop_name, s.whatsapp as shop_whatsapp, s.email as shop_email
       from shop_products p join shops s on s.id = p.shop_id
       where p.review = 'pending' order by p.changed_at`
    )
  ).map(toReview);

async function decide(productId, body) {
  const isApproved = body.decision === 'approve';
  if (!isApproved && body.decision !== 'reject') throw new ApiError(400, 'Choose approve or ask for changes');
  const note = isApproved ? '' : text(body.note, 'What to change', 1000, true);

  return transaction(async (db) => {
    const [row] = await db(
      `select p.*, s.email as shop_email from shop_products p join shops s on s.id = p.shop_id
       where p.id = $1 for update of p`,
      [productId]
    );
    if (!row) throw new ApiError(404, 'This product has been deleted by the seller');
    // Never approve something other than what the owner looked at
    if (row.review !== 'pending' || row.changed_at.toISOString() !== body.changedAt) {
      throw new ApiError(409, 'The seller has changed this product, or it was already reviewed. Look at it again.');
    }
    if (isApproved) {
      await db(
        `update shop_products set review = 'approved', review_note = '', live_details = details where id = $1`,
        [productId]
      );
    } else {
      await db(`update shop_products set review = 'rejected', review_note = $2 where id = $1`, [productId, note]);
    }
    const replaced = isApproved
      ? (row.live_details?.images || []).filter((url) => !row.details.images.includes(url))
      : [];
    return { row, note, isApproved, replaced };
  });
}

async function route(req, res, parts) {
  const account = await requireAccount(req);
  if (!account.is_owner) throw new ApiError(403, 'Only the store owner can review products');
  const { method } = req;
  if (parts.length === 1 && method === 'POST') {
    const { row, note, isApproved, replaced } = await decide(parts[0], await readChange(req));
    await deleteImages(await unusedImages(replaced));
    emailReviewDecision(row.shop_email, row.details.name, isApproved, note).catch((err) =>
      console.error('[Email]', err.message)
    );
  } else if (parts.length > 0 || method !== 'GET') {
    throw new ApiError(404, 'Endpoint not found');
  }
  sendJson(res, 200, { reviews: await listReviews() });
}

export const handleReviewApi = apiHandler(['reviews'], route);
