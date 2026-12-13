/**
 * Shop API: lets a seller create a shop, upload product images and manage
 * products. Everything, images included, is in the database. Used by server/index.mjs and by the Vite dev server.
 *
 * Public:   GET  /api/shops                       every shop with its live products
 *           GET  /api/uploads/:file               an uploaded image
 *           POST /api/shops                       create a shop, returns its access key
 * New products and changes to them go live only once the store owner approves them
 * (server/reviewApi.mjs). Customers see the last approved version meanwhile.
 *
 * Owner:    GET | PATCH    /api/shops/:id         (Authorization: Bearer <access key>)
 *           POST           /api/shops/:id/images  raw image bytes
 *           POST           /api/shops/:id/products
 *           PATCH | DELETE /api/shops/:id/products/:productId
 *           GET            /api/shops/:id/orders
 *           PATCH          /api/shops/:id/orders/:orderId   { change }
 */
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { clientIp, countAttempt } from './accountApi.mjs';
import { loadCatalog } from './catalog.mjs';
import { query, transaction } from './db.mjs';
import { emailReviewWaiting } from './email.mjs';
import { changeOrder, listOrders } from './ordersApi.mjs';
import { ApiError, apiHandler, readBody, readJson, sendJson, text } from './shared.mjs';


const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_IMAGES_PER_SHOP = 3500;
const MAX_IMAGES_PER_PRODUCT = 6;
const MAX_PRODUCTS_PER_SHOP = 500;
const CATEGORIES = ['powders', 'bars', 'snacks', 'oats', 'pre-workout', 'drinks'];
const MIME = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };

// --- Storage ---------------------------------------------------------------

const toShopProduct = (row) => ({
  id: row.id,
  slug: row.slug,
  ...row.details,
  stock: row.stock,
  createdAt: row.created_at,
  review: row.review,
  reviewNote: row.review_note,
  isOnStore: row.live_details !== null,
  // Only for the public list: the approved version, shown while it isn't hidden
  live: row.live_details && { ...row.live_details, status: row.details.status }
});

const toShop = (row, products) => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  tagline: row.tagline,
  bio: row.bio,
  location: row.location,
  logo: row.logo,
  whatsapp: row.whatsapp,
  email: row.email,
  joinsOffers: row.joins_offers,
  createdAt: row.created_at,
  products: products.filter((p) => p.shop_id === row.id).map(toShopProduct)
});

/** One shop with its products, or every shop when no id is given. Newest first. */
async function readShops(id = null) {
  const [shops, products] = await Promise.all([
    query('select * from shops where $1::text is null or id = $1 order by created_at desc', [id]),
    query('select * from shop_products where $1::text is null or shop_id = $1 order by created_at desc', [id])
  ]);
  return shops.map((shop) => toShop(shop, products));
}

export const deleteImages = (urls) =>
  query('delete from uploads where file = any($1)', [urls.map((url) => url.split('/').pop())]);

// --- Access ----------------------------------------------------------------

const hashKey = (key) => createHash('sha256').update(key).digest('hex');

async function requireShopKey(req, shopId) {
  const [shop] = await query('select key_hash from shops where id = $1', [shopId]);
  if (!shop) throw new ApiError(404, 'Shop not found');
  const key = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!timingSafeEqual(Buffer.from(hashKey(key)), Buffer.from(shop.key_hash))) {
    throw new ApiError(401, 'This access key does not open this shop');
  }
}

// Customers only see approved, visible products, and only shops that have some.
// The WhatsApp number is only shown to customers who have ordered from the shop.
const publicView = ({ whatsapp, email, ...shop }) => ({
  ...shop,
  products: shop.products
    .filter((p) => p.live && p.live.status === 'live')
    .map(({ id, slug, stock, createdAt, live }) => ({ id, slug, ...live, stock, createdAt }))
});
const ownView = (shop) => ({ ...shop, products: shop.products.map(({ live, ...p }) => p) });

/** Whether two versions of a product look the same to customers. Stock and hiding don't count. */
const stable = (value) =>
  Array.isArray(value)
    ? value.map(stable)
    : value && typeof value === 'object'
      ? Object.fromEntries(Object.keys(value).sort().map((k) => [k, stable(value[k])]))
      : value;
export const sameContent = (a, b) =>
  !!a && !!b && JSON.stringify(stable({ ...a, status: null })) === JSON.stringify(stable({ ...b, status: null }));

// --- Validation ------------------------------------------------------------

function number(value, label, { min = 0, max = 10_000_000, integer = false } = {}) {
  const n = typeof value === 'number' ? value : NaN;
  if (!Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))) {
    throw new ApiError(400, `${label} must be a ${integer ? 'whole ' : ''}number from ${min} to ${max}`);
  }
  return n;
}

const optionalNumber = (value, label, opts) =>
  value === null || value === undefined ? null : number(value, label, opts);

// Only accept images this shop uploaded itself.
const isOwnImage = (shopId, url) =>
  typeof url === 'string' &&
  new RegExp(`^/api/uploads/${shopId}-[a-f0-9]{16}\\.(jpg|png|webp)$`).test(url);

async function parseShop(body, shopId) {
  const { toWhatsApp } = await loadCatalog();
  const whatsapp = toWhatsApp(text(body.whatsapp, 'WhatsApp number', 25, true));
  if (!whatsapp) throw new ApiError(400, 'Enter a valid WhatsApp number');
  const email = text(body.email, 'Email', 254);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, 'Enter a valid email address');
  const logo = body.logo || '';
  if (logo && !isOwnImage(shopId, logo)) throw new ApiError(400, 'Upload the logo first');
  return {
    name: text(body.name, 'Shop name', 60, true),
    tagline: text(body.tagline, 'Tagline', 100),
    bio: text(body.bio, 'About', 1000),
    location: text(body.location, 'Location', 100),
    logo,
    whatsapp,
    email,
    joinsOffers: body.joinsOffers === true
  };
}

function parseProduct(body, shopId) {
  const images = Array.isArray(body.images) ? body.images : [];
  if (images.length === 0) throw new ApiError(400, 'Add at least one product image');
  if (images.length > MAX_IMAGES_PER_PRODUCT) {
    throw new ApiError(400, `A product can have up to ${MAX_IMAGES_PER_PRODUCT} images`);
  }
  if (!images.every((url) => isOwnImage(shopId, url))) throw new ApiError(400, 'Invalid product image');
  if (!CATEGORIES.includes(body.category)) throw new ApiError(400, 'Choose a category');

  const price = number(body.price, 'Price', { min: 1 });
  const originalPrice = optionalNumber(body.originalPrice, 'MRP', { min: 1 });
  if (originalPrice !== null && originalPrice < price) {
    throw new ApiError(400, 'MRP cannot be lower than the selling price');
  }

  const flavors = (Array.isArray(body.flavors) ? body.flavors : [])
    .map((f) => text(f, 'Flavour', 60))
    .filter(Boolean);
  if (flavors.length > 20) throw new ApiError(400, 'A product can have up to 20 flavours');

  return {
    name: text(body.name, 'Product name', 120, true),
    description: text(body.description, 'Description', 3000),
    category: body.category,
    price,
    originalPrice,
    stock: number(body.stock, 'Stock', { integer: true, max: 1_000_000 }),
    size: text(body.size, 'Pack size', 60),
    flavors: [...new Set(flavors)],
    protein: optionalNumber(body.protein, 'Protein', { max: 1000 }),
    sugar: optionalNumber(body.sugar, 'Sugar', { max: 1000 }),
    calories: optionalNumber(body.calories, 'Calories', { max: 10000 }),
    images,
    status: body.status === 'hidden' ? 'hidden' : 'live'
  };
}

// The random suffix keeps links unique, including against the built-in brands and products.
function makeSlug(name, fallback) {
  const base = name
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 50)
    .replace(/^-+|-+$/g, '');
  return `${base || fallback}-${randomBytes(3).toString('hex')}`;
}

// --- HTTP helpers ----------------------------------------------------------

// Trust the file's first bytes, not the name or type the browser claims.
function imageExtension(buf) {
  if (buf.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'jpg';
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buf.toString('latin1', 0, 4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP') return 'webp';
  return null;
}

// --- Routes ----------------------------------------------------------------

async function serveUpload(res, file) {
  const match = /^[a-f0-9]{16}-[a-f0-9]{16}\.(jpg|png|webp)$/.exec(file);
  if (!match) throw new ApiError(404, 'Image not found');
  const [image] = await query('select data from uploads where file = $1', [file]);
  if (!image) throw new ApiError(404, 'Image not found');
  const { data } = image;
  res.writeHead(200, {
    'Content-Type': MIME[match[1]],
    'Content-Length': data.length,
    'Cache-Control': 'public, max-age=31536000, immutable',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(data);
}

async function createShop(req, res) {
  const id = randomBytes(8).toString('hex');
  const fields = await parseShop(await readJson(req), id);
  countAttempt(`shop:${clientIp(req)}`, 10);
  const key = `${id}.${randomBytes(24).toString('base64url')}`;
  const slug = makeSlug(fields.name, 'shop');
  const [row] = await query(
    `insert into shops (id, slug, name, tagline, bio, location, logo, whatsapp, email, joins_offers, key_hash)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) returning *`,
    [
      id, slug, fields.name, fields.tagline, fields.bio, fields.location, fields.logo,
      fields.whatsapp, fields.email, fields.joinsOffers, hashKey(key)
    ]
  );
  sendJson(res, 201, { shop: toShop(row, []), key });
}

async function uploadImage(req, res, shopId) {
  const data = await readBody(req, MAX_IMAGE_BYTES, 'Image must be 4 MB or smaller');
  const ext = imageExtension(data);
  if (!ext) throw new ApiError(415, 'Use a JPG, PNG or WebP image');
  const file = `${shopId}-${randomBytes(8).toString('hex')}.${ext}`;
  // Photos that were uploaded but never saved with a product would pile up
  await query(
    `delete from uploads u where u.shop_id = $1 and u.created_at < now() - interval '1 day'
       and not exists (select from shops s where s.id = $1 and s.logo = '/api/uploads/' || u.file)
       and not exists (select from shop_products p where p.shop_id = $1
                         and (p.details->'images' ? ('/api/uploads/' || u.file)
                              or coalesce(p.live_details->'images', '[]') ? ('/api/uploads/' || u.file)))
       and not exists (select from order_items i where i.image = '/api/uploads/' || u.file)
       and not exists (select from subscriptions n where n.image = '/api/uploads/' || u.file)`,
    [shopId]
  );
  const [{ count }] = await query('select count(*)::int as count from uploads where shop_id = $1', [shopId]);
  if (count >= MAX_IMAGES_PER_SHOP) throw new ApiError(400, 'This shop has too many photos. Remove some products first.');
  await query('insert into uploads (file, shop_id, data) values ($1, $2, $3)', [file, shopId, data]);
  sendJson(res, 201, { url: `/api/uploads/${file}` });
}

/**
 * Makes one change to a shop. Returns the images it no longer uses, and the product if it now
 * waits for the owner's review for the first time.
 */
async function changeShop(shopId, child, productId, method, body) {
  return transaction(async (db) => {
    const [shop] = await db('select * from shops where id = $1 for update', [shopId]);
    if (!shop) throw new ApiError(404, 'Shop not found');

    if (!child) {
      const fields = await parseShop({ ...shop, joinsOffers: shop.joins_offers, ...body }, shopId);
      await db(
        `update shops set name = $2, tagline = $3, bio = $4, location = $5, logo = $6, whatsapp = $7, email = $8,
           joins_offers = $9 where id = $1`,
        [
          shopId, fields.name, fields.tagline, fields.bio, fields.location, fields.logo,
          fields.whatsapp, fields.email, fields.joinsOffers
        ]
      );
      return { removed: shop.logo && shop.logo !== fields.logo ? [shop.logo] : [] };
    }

    if (!productId) {
      const [{ count }] = await db('select count(*)::int as count from shop_products where shop_id = $1', [shopId]);
      if (count >= MAX_PRODUCTS_PER_SHOP) {
        throw new ApiError(400, `A shop can list up to ${MAX_PRODUCTS_PER_SHOP} products`);
      }
      const { stock, ...details } = parseProduct(body, shopId);
      await db('insert into shop_products (id, shop_id, slug, stock, details) values ($1, $2, $3, $4, $5)', [
        randomBytes(8).toString('hex'),
        shopId,
        makeSlug(details.name, 'product'),
        stock,
        details
      ]);
      return { removed: [], waiting: { shopName: shop.name, name: details.name, isNew: true } };
    }

    const [previous] = await db('select * from shop_products where id = $1 and shop_id = $2 for update', [
      productId,
      shopId
    ]);
    if (!previous) throw new ApiError(404, 'Product not found');
    const liveImages = previous.live_details?.images || [];
    if (method === 'DELETE') {
      await db('delete from shop_products where id = $1', [productId]);
      return { removed: [...new Set([...previous.details.images, ...liveImages])] };
    }
    const { stock, ...details } = parseProduct({ ...previous.details, stock: previous.stock, ...body }, shopId);
    // Changing what customers see needs approval again; stock and hiding don't.
    // Going back to the approved version needs none.
    const changed = !sameContent(details, previous.details);
    const review = !changed
      ? previous.review
      : sameContent(details, previous.live_details)
        ? 'approved'
        : 'pending';
    await db(
      `update shop_products set stock = $2, details = $3, review = $4,
         review_note = case when $5 then '' else review_note end,
         changed_at = case when $5 then now() else changed_at end
       where id = $1`,
      [productId, stock, details, review, changed]
    );
    return {
      removed: previous.details.images.filter((url) => !details.images.includes(url) && !liveImages.includes(url)),
      waiting:
        review === 'pending' && previous.review !== 'pending'
          ? { shopName: shop.name, name: details.name, isNew: !previous.live_details }
          : null
    };
  });
}

/** Past orders still show a product's picture after it is changed or deleted. */
export async function unusedImages(urls) {
  if (urls.length === 0) return [];
  const used = await query(
    'select image from order_items where image = any($1) union select image from subscriptions where image = any($1)',
    [urls]
  );
  return urls.filter((url) => !used.some((row) => row.image === url));
}

async function route(req, res, parts, resource) {
  const { method } = req;
  const [shopId, child, itemId] = parts;

  if (resource === 'uploads') {
    if (parts.length === 1 && (method === 'GET' || method === 'HEAD')) return serveUpload(res, shopId);
    throw new ApiError(404, 'Image not found');
  }

  if (parts.length === 0) {
    if (method === 'GET') {
      const shops = (await readShops()).map(publicView).filter((shop) => shop.products.length > 0);
      return sendJson(res, 200, { shops });
    }
    if (method === 'POST') return createShop(req, res);
    throw new ApiError(405, 'Method not allowed');
  }

  if (!/^[a-f0-9]{16}$/.test(shopId)) throw new ApiError(404, 'Shop not found');
  await requireShopKey(req, shopId);

  const sendOwn = async (status = 200) => sendJson(res, status, { shop: ownView((await readShops(shopId))[0]) });
  if (parts.length === 1 && method === 'GET') return sendOwn();
  if (parts.length === 2 && child === 'images' && method === 'POST') return uploadImage(req, res, shopId);
  if (parts.length === 2 && child === 'orders' && method === 'GET') {
    return sendJson(res, 200, { orders: await listOrders({ shopId }) });
  }
  if (parts.length === 3 && child === 'orders' && method === 'PATCH') {
    const { change } = await readJson(req);
    await changeOrder(itemId, shopId, change);
    return sendJson(res, 200, { orders: await listOrders({ shopId }) });
  }

  const isProducts = child === 'products';
  const isChange =
    (parts.length === 1 && method === 'PATCH') ||
    (parts.length === 2 && isProducts && method === 'POST') ||
    (parts.length === 3 && isProducts && (method === 'PATCH' || method === 'DELETE'));
  if (!isChange) throw new ApiError(404, 'Endpoint not found');

  const body = method === 'DELETE' ? null : await readJson(req);
  const { removed, waiting } = await changeShop(shopId, child, itemId, method, body);
  await deleteImages(await unusedImages(removed));
  if (waiting) {
    emailReviewWaiting(waiting.shopName, waiting.name, waiting.isNew).catch((err) => console.error('[Email]', err.message));
  }
  await sendOwn(method === 'POST' ? 201 : 200);
}

export const handleShopApi = apiHandler(['shops', 'uploads'], route);
