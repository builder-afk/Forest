/**
 * The store owner's dashboard. Only accounts marked as owner (npm run make-owner) can use it.
 *
 *   GET  /api/owner/overview     what needs attention, and how the store is doing
 *   GET  /api/owner/shops        every seller, with contact details and how they're doing
 *   POST /api/owner/test-email   sends a test email to the owner's own address
 */
import { requireAccount } from './accountApi.mjs';
import { query } from './db.mjs';
import { emailsOn, sendEmail } from './email.mjs';
import { ApiError, apiHandler, readChange, sendJson } from './shared.mjs';

// What one line of an order brings in, as the customer pays it
const LINE_TOTAL = 'i.quantity * i.unit_price - i.discount + i.shipping';

async function overview(account) {
  const [counts] = await query(
    `select
       (select count(*)::int from shop_products where review = 'pending') as reviews_waiting,
       (select count(*)::int from shops) as sellers,
       (select count(*)::int from shop_products where live_details is not null and details->>'status' = 'live') as live_products,
       (select count(*)::int from accounts) as customers,
       (select count(*)::int from orders) as orders,
       (select count(*)::int from orders where created_at > now() - interval '30 days') as orders_30_days`
  );
  // One "part" is one seller's share of an order, which is paid and sent on its own
  const parts = await query(
    `select (i.shop_id is null) as is_own,
            count(distinct i.order_id) filter (where i.status = 'placed' and not i.is_paid)::int as to_be_paid,
            count(distinct i.order_id) filter (where i.status = 'placed' and i.is_paid)::int as to_send,
            count(distinct i.order_id) filter (where i.status = 'shipped')::int as on_the_way,
            coalesce(sum(${LINE_TOTAL}) filter (where i.is_paid and i.status <> 'cancelled'), 0) as paid,
            coalesce(sum(${LINE_TOTAL}) filter (
              where i.is_paid and i.status <> 'cancelled' and o.created_at > now() - interval '30 days'), 0) as paid_30_days
     from order_items i join orders o on o.id = i.order_id
     group by 1`
  );
  const part = (isOwn) =>
    parts.find((p) => p.is_own === isOwn) || { to_be_paid: 0, to_send: 0, on_the_way: 0, paid: 0, paid_30_days: 0 };
  const shape = (p) => ({
    toBePaid: p.to_be_paid,
    toSend: p.to_send,
    onTheWay: p.on_the_way,
    paid: Number(p.paid),
    paid30Days: Number(p.paid_30_days)
  });
  const [whatsapp] = await query(`select value from settings where name = 'whatsapp'`);
  return {
    reviewsWaiting: counts.reviews_waiting,
    sellers: counts.sellers,
    liveProducts: counts.live_products,
    customers: counts.customers,
    orders: counts.orders,
    orders30Days: counts.orders_30_days,
    own: shape(part(true)),
    sellersOrders: shape(part(false)),
    emailReady: emailsOn(),
    emailFrom: process.env.EMAIL_FROM || process.env.SMTP_USER || '',
    ownerEmail: account.email,
    whatsapp: whatsapp?.value || ''
  };
}

async function shops() {
  const rows = await query(
    `select s.id, s.slug, s.name, s.location, s.logo, s.whatsapp, s.email, s.joins_offers, s.created_at,
       (select count(*)::int from shop_products p where p.shop_id = s.id) as products,
       (select count(*)::int from shop_products p where p.shop_id = s.id
          and p.live_details is not null and p.details->>'status' = 'live') as live,
       (select count(*)::int from shop_products p where p.shop_id = s.id and p.review = 'pending') as waiting,
       (select count(*)::int from shop_products p where p.shop_id = s.id and p.review = 'rejected') as needs_changes,
       (select count(distinct i.order_id)::int from order_items i where i.shop_id = s.id) as orders,
       (select count(distinct i.order_id)::int from order_items i where i.shop_id = s.id
          and i.status = 'placed') as open_orders,
       (select coalesce(sum(${LINE_TOTAL}), 0) from order_items i where i.shop_id = s.id
          and i.is_paid and i.status <> 'cancelled') as paid
     from shops s order by s.created_at desc`
  );
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    location: r.location,
    logo: r.logo,
    whatsapp: r.whatsapp,
    email: r.email,
    joinsOffers: r.joins_offers,
    createdAt: r.created_at,
    products: r.products,
    live: r.live,
    waiting: r.waiting,
    needsChanges: r.needs_changes,
    orders: r.orders,
    openOrders: r.open_orders,
    paid: Number(r.paid)
  }));
}

async function testEmail(account) {
  if (!emailsOn()) {
    throw new ApiError(400, 'Emails are off. Add your Gmail app password to the .env file, then restart the site.');
  }
  try {
    await sendEmail(
      account.email,
      'Test email from The Protein Forest',
      'Order emails are working. You will get an email for every new order and every product waiting for review.'
    );
  } catch (err) {
    console.error('[Email] test failed:', err.message);
    const isLogin = /auth|credentials|535|534/i.test(err.message);
    throw new ApiError(
      502,
      isLogin
        ? 'Gmail refused the sign-in. Check SMTP_USER and the app password in .env, then restart the site.'
        : `The email couldn't be sent: ${err.message.slice(0, 120)}`
    );
  }
}

async function route(req, res, parts) {
  const account = await requireAccount(req);
  if (!account.is_owner) throw new ApiError(403, 'Only the store owner can open this');
  const { method } = req;
  const [name] = parts;
  if (parts.length === 1 && name === 'overview' && method === 'GET') {
    return sendJson(res, 200, { overview: await overview(account) });
  }
  if (parts.length === 1 && name === 'shops' && method === 'GET') return sendJson(res, 200, { shops: await shops() });
  if (parts.length === 1 && name === 'test-email' && method === 'POST') {
    await readChange(req);
    await testEmail(account);
    return sendJson(res, 200, { sentTo: account.email });
  }
  throw new ApiError(404, 'Endpoint not found');
}

export const handleOwnerApi = apiHandler(['owner'], route);
