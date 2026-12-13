/**
 * Orders and repeat deliveries. Prices, discounts and stock are always worked out here, never
 * taken from the browser. Customers pay each seller over WhatsApp, and the seller marks it paid.
 *
 * Customer: GET    /api/orders                    their orders
 *           POST   /api/orders                    place an order
 *           POST   /api/orders/:id/cancel         cancel before it is paid or sent
 *           GET    /api/subscriptions             their repeat deliveries
 *           POST   /api/subscriptions/:id/skip    move the next delivery back 4 weeks
 *           POST   /api/subscriptions/:id/cancel
 * Owner:    GET    /api/orders/all                every order in the store
 *           PATCH  /api/orders/:id                { shopId, change } for one seller's part of an order
 *           GET | PUT /api/orders/settings        the store's own WhatsApp number
 *
 * Sellers see and update their own part of an order through /api/shops/:id/orders.
 */
import { randomBytes, randomInt } from 'node:crypto';
import { countAttempt, parseCart, parseDetails, requireAccount } from './accountApi.mjs';
import { loadCatalog } from './catalog.mjs';
import { query, transaction } from './db.mjs';
import { emailCustomerCancelled, emailNewOrder, emailOrderChange } from './email.mjs';
import { ApiError, apiHandler, readChange, sendJson } from './shared.mjs';

const REPEAT_DAYS = 28;

/** Emails are extra: a problem with one is logged and never fails the request. */
const inBackground = (task) => task.catch((err) => console.error('[Email]', err));

// --- Reading orders ----------------------------------------------------------------

/** Newest first, open orders on top. Limited to one customer, one seller's items or one order. */
export async function listOrders({ accountId = null, shopId = null, orderId = null } = {}) {
  const rows = await query(
    `select o.id, o.created_at as "createdAt", o.name, o.email, o.phone, o.address, o.promo_code as "promoCode",
       json_agg(json_build_object(
         'position', i.position, 'shopId', i.shop_id, 'shopName', s.name, 'productId', i.product_id,
         'name', i.name, 'flavor', i.flavor, 'size', i.size, 'image', i.image, 'quantity', i.quantity,
         'unitPrice', i.unit_price, 'discount', i.discount, 'shipping', i.shipping,
         'isSubscription', i.is_subscription, 'status', i.status, 'isPaid', i.is_paid,
         'whatsapp', case when i.shop_id is null
           then coalesce((select value from settings where name = 'whatsapp'), '') else coalesce(s.whatsapp, '') end
       ) order by i.position) as items
     from orders o
     join order_items i on i.order_id = o.id
     left join shops s on s.id = i.shop_id
     where ($1::text is null or o.account_id = $1)
       and ($2::text is null or i.shop_id = $2)
       and ($3::text is null or o.id = $3)
     group by o.id
     order by bool_or(i.status in ('placed', 'shipped')) desc, o.created_at desc
     limit 500`,
    [accountId, shopId, orderId]
  );
  // Sellers need the name, phone and address to deliver, but not the email
  return shopId ? rows.map(({ email, ...order }) => order) : rows;
}

const readOrder = async (orderId) => (await listOrders({ orderId }))[0];

// --- Creating orders -------------------------------------------------------------------

/**
 * Looks up what each cart line is right now and locks sellers' stock until the transaction ends.
 * A line that can't be bought gets a `problem`, with isGone set when it won't come back by itself.
 */
async function resolveLines(db, lines) {
  const { PRODUCTS, canSubscribe, toProduct } = await loadCatalog();
  const ids = lines.filter((l) => l.productId.startsWith('shop-')).map((l) => l.productId.slice(5));
  // Always locked in the same order, so two orders can't wait for each other forever
  const rows = await db(
    `select p.*, s.name as shop_name, s.slug as shop_slug, s.joins_offers from shop_products p
     join shops s on s.id = p.shop_id where p.id = any($1) order by p.id for update of p`,
    [ids]
  );
  const left = new Map(rows.map((row) => [row.id, row.stock]));

  return lines.map((line) => {
    const row = rows.find((r) => `shop-${r.id}` === line.productId);
    const product = row
      ? row.live_details &&
        row.details.status === 'live' &&
        toProduct(
          { name: row.shop_name, slug: row.shop_slug, joinsOffers: row.joins_offers },
          { id: row.id, slug: row.slug, ...row.live_details, stock: row.stock }
        )
      : PRODUCTS.find((p) => p.id === line.productId);
    const flavor = product && product.flavors.find((f) => f.id === line.flavorId);
    const size = product && product.sizes.find((s) => s.id === line.sizeId);
    if (!product || !flavor || !size) {
      return { ...line, isGone: true, problem: 'Something in your cart is no longer sold. Reload the page to update your cart.' };
    }
    if (line.isSubscription && !canSubscribe(product)) {
      return { ...line, isGone: true, problem: `${product.name} can't be bought as a subscription any more. Remove it to continue.` };
    }
    if (!product.inStock || !flavor.inStock) {
      return { ...line, problem: `${product.name} is sold out. Remove it from your cart to continue.` };
    }
    if (row) {
      if (line.quantity > left.get(row.id)) {
        return { ...line, problem: `Only ${row.stock} left of ${product.name}. Lower the quantity to continue.` };
      }
      left.set(row.id, left.get(row.id) - line.quantity);
    }
    return { ...line, product, flavor, size, shopId: row ? row.shop_id : null };
  });
}

// No letters or digits that look alike, so it can be read out over the phone
const ID_LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const newOrderId = () => `PF-${Array.from({ length: 8 }, () => ID_LETTERS[randomInt(ID_LETTERS.length)]).join('')}`;

/** Saves an order for lines that all resolved, takes the stock and starts any new subscriptions. */
async function saveOrder(db, { account, details, items, pricing, promo, checkoutId }) {
  const id = newOrderId();
  await db(
    `insert into orders (id, account_id, checkout_id, name, email, phone, address, promo_code, payment_method)
     values ($1, $2, $3, $4, $5, $6, $7, $8, 'whatsapp')`,
    [
      id,
      account.id,
      checkoutId,
      details.name,
      account.email,
      details.phone,
      details.address,
      promo && pricing.discount > 0 ? promo.code : ''
    ]
  );

  const rows = [];
  for (const [position, item] of items.entries()) {
    const row = {
      position,
      shop_id: item.shopId,
      product_id: item.productId,
      name: item.product.name,
      flavor: item.flavor.name,
      size: item.size.label,
      image: item.product.image,
      quantity: item.quantity,
      unit_price: pricing.lines[position].unitPrice,
      discount: pricing.lines[position].discount,
      shipping: pricing.lines[position].shipping,
      is_subscription: item.isSubscription,
      subscription_id: item.subscriptionId || null
    };
    if (item.isSubscription && !item.subscriptionId) {
      row.subscription_id = randomBytes(8).toString('hex');
      await db(
        `insert into subscriptions (id, account_id, first_order_id, product_id, flavor_id, size_id,
           name, flavor, size, image, quantity, next_at)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, now() + make_interval(days => $12))`,
        [
          row.subscription_id, account.id, id, item.productId, item.flavorId, item.sizeId,
          row.name, row.flavor, row.size, row.image, row.quantity, REPEAT_DAYS
        ]
      );
    }
    rows.push(row);
  }
  const columns = Object.keys(rows[0]).join(', ');
  await db(
    `insert into order_items (order_id, ${columns})
     select $1, ${columns} from jsonb_populate_recordset(null::order_items, $2)`,
    [id, JSON.stringify(rows)]
  );
  await moveStock(db, rows, -1);
  return id;
}

/** Takes sellers' stock (-1) or puts it back (1). */
async function moveStock(db, items, direction) {
  const counts = new Map();
  for (const item of items) {
    if (!item.product_id.startsWith('shop-')) continue;
    const id = item.product_id.slice(5);
    counts.set(id, (counts.get(id) || 0) + item.quantity * direction);
  }
  for (const [id, change] of [...counts].sort(([a], [b]) => (a < b ? -1 : 1))) {
    await db('update shop_products set stock = stock + $2 where id = $1', [id, change]);
  }
}

async function placeOrder(req, res, account) {
  const body = await readChange(req);
  const details = parseDetails(body, true);
  const lines = parseCart(body.items);
  if (lines.length === 0) throw new ApiError(400, 'Your cart is empty');
  if (!/^[a-f0-9]{32}$/.test(body.checkoutId)) throw new ApiError(400, 'Please reload the page and try again');
  countAttempt(`order:${account.id}`, 20);

  const { findPromo, priceCart } = await loadCatalog();
  const promo = findPromo(typeof body.promoCode === 'string' ? body.promoCode : '');
  if (body.promoCode && !promo) throw new ApiError(400, 'That promo code is not valid');

  const { id, isNew } = await transaction(async (db) => {
    // Orders from one customer wait for each other, so a double click can't order twice
    const [customer] = await db('select id from accounts where id = $1 for update', [account.id]);
    if (!customer) throw new ApiError(401, 'Please log in again');
    const [existing] = await db('select id from orders where account_id = $1 and checkout_id = $2', [
      account.id,
      body.checkoutId
    ]);
    if (existing) return { id: existing.id, isNew: false };

    const items = await resolveLines(db, lines);
    const blocked = items.find((item) => item.problem);
    if (blocked) throw new ApiError(409, blocked.problem);
    const pricing = priceCart(items, promo);
    if (pricing.total !== body.expectedTotal) {
      throw new ApiError(409, 'Prices have changed. Reload the page to see the new total.');
    }

    const id = await saveOrder(db, { account, details, items, pricing, promo, checkoutId: body.checkoutId });
    await db(`update accounts set cart = '[]' where id = $1`, [account.id]);
    // Repeat deliveries go to the address in the account
    if (body.saveAddress === true || items.some((item) => item.isSubscription)) {
      await db('update accounts set phone = $2, address = $3 where id = $1', [account.id, details.phone, details.address]);
    }
    return { id, isNew: true };
  });

  const order = await readOrder(id);
  if (isNew) inBackground(emailNewOrder(order));
  sendJson(res, 201, { order });
}

// --- Repeat deliveries -------------------------------------------------------------------

const listSubscriptions = (accountId) =>
  query(
    `select id, product_id as "productId", name, flavor, size, image, quantity, next_at as "nextAt", note
     from subscriptions where account_id = $1 and is_active order by next_at`,
    [accountId]
  );

/** Creates the orders that are due for one customer. Returns the new order's id, if there is one. */
const repeatOrder = (accountId) =>
  transaction(async (db) => {
    const { priceCart } = await loadCatalog();
    const [account] = await db('select * from accounts where id = $1 for update', [accountId]);
    const due = await db(
      `select s.*, exists (
         select from order_items i where i.subscription_id = s.id and i.status = 'placed' and not i.is_paid
       ) as is_unpaid
       from subscriptions s where s.account_id = $1 and s.is_active and s.next_at <= now() order by s.created_at for update of s`,
      [accountId]
    );
    if (!account || due.length === 0) return null;

    const postpone = (subscription, days, note) =>
      db('update subscriptions set next_at = now() + make_interval(days => $2), note = $3 where id = $1', [
        subscription.id,
        days,
        note
      ]);

    let details;
    try {
      details = parseDetails(account, true);
    } catch {
      for (const s of due) await postpone(s, 1, 'Add your phone number and address under Details so we can deliver.');
      return null;
    }

    const payable = [];
    for (const s of due) {
      if (s.is_unpaid) await postpone(s, REPEAT_DAYS, 'Skipped, because your last delivery has not been paid for yet.');
      else payable.push(s);
    }
    const lines = await resolveLines(
      db,
      payable.map((s) => ({
        subscriptionId: s.id,
        productId: s.product_id,
        flavorId: s.flavor_id,
        sizeId: s.size_id,
        quantity: s.quantity,
        isSubscription: true
      }))
    );

    const items = [];
    for (const [index, line] of lines.entries()) {
      const subscription = payable[index];
      if (line.isGone) {
        await db('update subscriptions set is_active = false where id = $1', [subscription.id]);
      } else if (line.problem) {
        await postpone(subscription, 1, 'Sold out right now. We check again every day.');
      } else {
        await postpone(subscription, REPEAT_DAYS, '');
        items.push(line);
      }
    }
    if (items.length === 0) return null;
    return saveOrder(db, {
      account,
      details,
      items,
      pricing: priceCart(items, null),
      promo: null,
      checkoutId: `repeat-${randomBytes(12).toString('hex')}`
    });
  });

/** Creates every repeat order that is due. Safe to run on several servers at once. */
export async function runRepeatOrders() {
  const accounts = await query('select distinct account_id from subscriptions where is_active and next_at <= now()');
  for (const { account_id: accountId } of accounts) {
    try {
      const id = await repeatOrder(accountId);
      if (id) await emailNewOrder(await readOrder(id), true);
    } catch (err) {
      console.error('[Repeat orders]', err);
    }
  }
}

/** Checks for due repeat orders now and then every hour, for as long as the server runs. */
export function startRepeatOrders() {
  const run = () => runRepeatOrders().catch((err) => console.error('[Repeat orders]', err.message));
  clearInterval(globalThis.repeatOrdersTimer); // the dev server starts this again when it reloads
  globalThis.repeatOrdersTimer = setInterval(run, 60 * 60 * 1000).unref();
  run();
}

// --- Changing an order ------------------------------------------------------------------

const NEXT = { placed: ['shipped', 'cancelled'], shipped: ['delivered', 'cancelled'], delivered: [], cancelled: [] };

/** Cancels items, puts their stock back and ends the subscriptions that began with this order. */
async function cancelItems(db, orderId, items) {
  await db(`update order_items set status = 'cancelled' where order_id = $1 and position = any($2)`, [
    orderId,
    items.map((i) => i.position)
  ]);
  await db('update subscriptions set is_active = false where first_order_id = $1 and id = any($2)', [
    orderId,
    items.map((i) => i.subscription_id).filter(Boolean)
  ]);
  await moveStock(db, items, 1);
}

/** Updates one seller's part of an order. shopId is null for the store's own products. */
export async function changeOrder(orderId, shopId, change) {
  await transaction(async (db) => {
    await db('select id from orders where id = $1 for update', [orderId]);
    const items = await db(
      'select * from order_items where order_id = $1 and shop_id is not distinct from $2 order by position',
      [orderId, shopId]
    );
    if (items.length === 0) throw new ApiError(404, 'Order not found');
    // Everything from one seller moves together
    const { status, is_paid: isPaid } = items[0];
    const isAllowed = change === 'paid' ? !isPaid && status !== 'cancelled' : NEXT[status].includes(change);
    if (!isAllowed) {
      throw new ApiError(409, `This order is already ${change === 'paid' && isPaid ? 'paid' : status}. Reload to see the latest.`);
    }
    if (change === 'cancelled') return cancelItems(db, orderId, items);
    await db(
      `update order_items set status = $3, is_paid = $4 where order_id = $1 and shop_id is not distinct from $2`,
      [orderId, shopId, change === 'paid' ? status : change, isPaid || change === 'paid']
    );
  });
  inBackground(readOrder(orderId).then((order) => emailOrderChange(order, shopId, change)));
}

async function cancelOwnOrder(orderId, accountId) {
  await transaction(async (db) => {
    const [order] = await db('select id from orders where id = $1 and account_id = $2 for update', [orderId, accountId]);
    if (!order) throw new ApiError(404, 'Order not found');
    const items = await db('select * from order_items where order_id = $1 order by position', [orderId]);
    const open = items.filter((i) => i.status !== 'cancelled');
    if (open.length === 0) throw new ApiError(409, 'This order is already cancelled');
    if (open.some((i) => i.status !== 'placed')) {
      throw new ApiError(409, 'This order is already on its way, so it can no longer be cancelled here.');
    }
    if (open.some((i) => i.is_paid)) {
      throw new ApiError(409, 'This order is already paid. Message the seller on WhatsApp to cancel it and get your refund.');
    }
    await cancelItems(db, orderId, open);
  });
  inBackground(readOrder(orderId).then(emailCustomerCancelled));
}

// --- Routes -------------------------------------------------------------------------------

async function subscriptionsRoute(req, res, parts, account) {
  const { method } = req;
  const [id, action] = parts;
  if (parts.length === 2 && method === 'POST' && (action === 'skip' || action === 'cancel')) {
    await readChange(req);
    const changed = await query(
      `update subscriptions set ${
        action === 'skip' ? `next_at = next_at + interval '${REPEAT_DAYS} days', note = ''` : 'is_active = false'
      } where id = $1 and account_id = $2 and is_active returning id`,
      [id, account.id]
    );
    if (changed.length === 0) throw new ApiError(404, 'Subscription not found');
  } else if (parts.length > 0 || method !== 'GET') {
    throw new ApiError(404, 'Endpoint not found');
  }
  sendJson(res, 200, { subscriptions: await listSubscriptions(account.id) });
}

const readSettings = async () => ({
  whatsapp: (await query(`select value from settings where name = 'whatsapp'`))[0]?.value || ''
});

async function ownerRoute(req, res, id) {
  const { method } = req;
  if (id === 'settings') {
    if (method === 'PUT') {
      const { whatsapp } = await readChange(req);
      const number = (await loadCatalog()).toWhatsApp(String(whatsapp ?? ''));
      if (!number) throw new ApiError(400, 'Enter a valid WhatsApp number');
      await query(
        `insert into settings (name, value) values ('whatsapp', $1) on conflict (name) do update set value = $1`,
        [number]
      );
    }
    return sendJson(res, 200, { settings: await readSettings() });
  }
  if (method === 'PATCH') {
    const { shopId, change } = await readChange(req);
    await changeOrder(id, typeof shopId === 'string' ? shopId : null, change);
  } else if (id !== 'all' || method !== 'GET') {
    throw new ApiError(404, 'Endpoint not found');
  }
  return sendJson(res, 200, { orders: await listOrders() });
}

async function route(req, res, parts, name) {
  const { method } = req;
  const account = await requireAccount(req);
  if (name === 'subscriptions') return subscriptionsRoute(req, res, parts, account);

  const [id, action] = parts;
  if (parts.length === 0 && method === 'POST') return placeOrder(req, res, account);
  if (parts.length === 1) {
    if (!account.is_owner) throw new ApiError(403, 'Only the store owner can do this');
    return ownerRoute(req, res, id);
  }
  if (parts.length === 2 && action === 'cancel' && method === 'POST') {
    await readChange(req);
    await cancelOwnOrder(id, account.id);
  } else if (parts.length > 0 || method !== 'GET') {
    throw new ApiError(404, 'Endpoint not found');
  }
  sendJson(res, 200, { orders: await listOrders({ accountId: account.id }) });
}

export const handleOrdersApi = apiHandler(['orders', 'subscriptions'], route);
