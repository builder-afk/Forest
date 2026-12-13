/**
 * Customer accounts: sign up, log in, and each customer's details, saved
 * products and cart.
 *
 * GET    /api/account             the logged-in customer, or { account: null }
 * PATCH  /api/account             change name, phone and address
 * DELETE /api/account             delete the account (needs the password)
 * POST   /api/account/signup      { name, email, password }
 * POST   /api/account/login       { email, password }
 * POST   /api/account/logout
 * POST   /api/account/password    { currentPassword, newPassword }
 * PUT    /api/account/bag         { accountId, cart, saved }
 *
 * Passwords are stored as salted scrypt hashes and sessions as hashes of a random
 * token, so the database never holds anything that can be used to log in. The session
 * cookie is HttpOnly and SameSite, and every change must be sent as JSON, which
 * other websites can't do on a customer's behalf.
 */
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { query, transaction } from './db.mjs';
import { ApiError, apiHandler, readChange, sendJson, text } from './shared.mjs';

const COOKIE = 'forest_session';
const SESSION_DAYS = 30;
const MAX_SESSIONS = 10;
const MIN_PASSWORD = 8;
const MAX_PASSWORD = 128;
const SCRYPT = { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

const scryptAsync = promisify(scrypt);
const sha256 = (value) => createHash('sha256').update(value).digest('hex');

const publicView = (row) => ({
  account: {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    address: row.address,
    isOwner: row.is_owner,
    createdAt: row.created_at
  },
  bag: { cart: row.cart, saved: row.saved }
});

const findByEmail = async (email) => (await query('select * from accounts where email = $1', [email]))[0];

// --- Passwords ---------------------------------------------------------------

async function hashPassword(password) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 32, SCRYPT);
  return { salt: salt.toString('base64'), hash: hash.toString('base64') };
}

// Checked when an email has no account, so both cases take the same time.
const NO_ACCOUNT = {
  password_salt: randomBytes(16).toString('base64'),
  password_hash: randomBytes(32).toString('base64')
};

async function passwordMatches(password, stored) {
  const hash = await scryptAsync(password, Buffer.from(stored.password_salt, 'base64'), 32, SCRYPT);
  return timingSafeEqual(hash, Buffer.from(stored.password_hash, 'base64'));
}

function parseNewPassword(value) {
  const password = typeof value === 'string' ? value : '';
  if (password.length < MIN_PASSWORD) {
    throw new ApiError(400, `Use a password with at least ${MIN_PASSWORD} characters`);
  }
  if (password.length > MAX_PASSWORD) {
    throw new ApiError(400, `Use a password with ${MAX_PASSWORD} characters or fewer`);
  }
  return password;
}

const givenPassword = (value) => (typeof value === 'string' ? value.slice(0, MAX_PASSWORD + 1) : '');

/** Stores a new password and logs out every device except the one given. */
const savePassword = async (accountId, password, keepTokenHash = '') => {
  const { salt, hash } = await hashPassword(password);
  await transaction(async (db) => {
    await db('update accounts set password_salt = $2, password_hash = $3 where id = $1', [accountId, salt, hash]);
    await db('delete from sessions where account_id = $1 and token_hash <> $2', [accountId, keepTokenHash]);
  });
};

/** Used by server/reset-password.mjs. */
export async function resetPassword(email, password) {
  const account = await findByEmail(parseEmail(email));
  if (!account) throw new ApiError(404, `No account uses ${email}`);
  await savePassword(account.id, parseNewPassword(password));
}

// --- Limits on guessing --------------------------------------------------------

const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map();

export function countAttempt(key, max) {
  const now = Date.now();
  if (attempts.size > 10_000) {
    for (const [k, entry] of attempts) if (entry.resetAt <= now) attempts.delete(k);
  }
  let entry = attempts.get(key);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + WINDOW_MS };
    attempts.set(key, entry);
  }
  entry.count += 1;
  if (entry.count > max) throw new ApiError(429, 'Too many tries. Wait 15 minutes, then try again.');
}

// Behind a proxy every request comes from the proxy, so read the address it recorded.
export function clientIp(req) {
  const forwarded = process.env.TRUST_PROXY && req.headers['x-forwarded-for'];
  return forwarded ? String(forwarded).split(',').pop().trim() : req.socket.remoteAddress || '';
}

/** Checks a password, allowing a limited number of wrong answers. */
async function checkPassword(req, email, account, password, message) {
  const ip = clientIp(req);
  const key = `login:${email}:${ip}`;
  countAttempt(key, 10);
  countAttempt(`login-ip:${ip}`, 100);
  const ok = await passwordMatches(givenPassword(password), account || NO_ACCOUNT);
  if (!account || !ok) throw new ApiError(400, message);
  attempts.delete(key);
}

// --- Sessions ------------------------------------------------------------------

function cookieHeader(req, value, maxAge) {
  const isHttps =
    req.socket.encrypted ||
    (process.env.TRUST_PROXY && req.headers['x-forwarded-proto'] === 'https') ||
    process.env.COOKIE_SECURE === '1';
  return {
    'Set-Cookie': `${COOKIE}=${value}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${isHttps ? '; Secure' : ''}`
  };
}

/** Starts a session and returns the cookie that opens it. */
async function startSession(req, db, accountId) {
  const token = randomBytes(32).toString('base64url');
  await db(
    `insert into sessions (token_hash, account_id, expires_at) values ($1, $2, now() + make_interval(days => $3))`,
    [sha256(token), accountId, SESSION_DAYS]
  );
  await db(
    `delete from sessions where account_id = $1 and (expires_at < now() or token_hash not in
       (select token_hash from sessions where account_id = $1 order by expires_at desc limit $2))`,
    [accountId, MAX_SESSIONS]
  );
  return cookieHeader(req, token, SESSION_DAYS * 24 * 60 * 60);
}

/** The hash of the session token in the request's cookie, or null. */
function sessionHash(req) {
  const match = new RegExp(`(?:^|;\\s*)${COOKIE}=([\\w-]{43})(?:;|$)`).exec(req.headers.cookie || '');
  return match ? sha256(match[1]) : null;
}

/** The logged-in customer's account row, or undefined. */
async function readSession(req) {
  const hash = sessionHash(req);
  if (!hash) return undefined;
  const rows = await query(
    `select a.* from sessions s join accounts a on a.id = s.account_id
     where s.token_hash = $1 and s.expires_at > now()`,
    [hash]
  );
  return rows[0];
}

export async function requireAccount(req) {
  const account = await readSession(req);
  if (!account) throw new ApiError(401, 'Please log in again');
  return account;
}

// --- Validation ------------------------------------------------------------------

function parseEmail(value) {
  const email = text(value, 'Email', 254, true).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, 'Enter a valid email address');
  return email;
}

/** Name, phone and address. Everything needed for a delivery must be there when `forDelivery` is set. */
export function parseDetails(body, forDelivery = false) {
  const a = body.address && typeof body.address === 'object' ? body.address : {};
  const phone = text(body.phone, 'Phone number', 20, forDelivery);
  if (phone && !/^\+?[\d\s-]{10,}$/.test(phone)) throw new ApiError(400, 'Enter a valid phone number');
  const address = {
    line1: text(a.line1, 'House number and street', 120, forDelivery),
    line2: text(a.line2, 'Apartment or landmark', 120),
    city: text(a.city, 'City', 60, forDelivery),
    state: text(a.state, 'State', 60, forDelivery),
    pincode: text(a.pincode, 'Pincode', 6, forDelivery)
  };
  if (address.pincode && !/^[1-9]\d{5}$/.test(address.pincode)) {
    throw new ApiError(400, 'Enter a valid 6-digit pincode');
  }
  return { name: text(body.name, 'Name', 80, true), phone, address };
}

const isId = (value) => typeof value === 'string' && value.length > 0 && value.length <= 100;

export function parseCart(cart) {
  if (!Array.isArray(cart) || cart.length > 100) throw new ApiError(400, 'A cart can hold up to 100 products');
  return cart.map((line) => {
    const { productId, flavorId, sizeId, quantity, isSubscription } = line || {};
    if (![productId, flavorId, sizeId].every(isId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      throw new ApiError(400, 'Invalid cart item');
    }
    return { productId, flavorId, sizeId, quantity, isSubscription: isSubscription === true };
  });
}

function parseSaved(saved) {
  if (!Array.isArray(saved) || saved.length > 500) throw new ApiError(400, 'You can save up to 500 products');
  if (!saved.every(isId)) throw new ApiError(400, 'Invalid saved product');
  return [...new Set(saved)];
}

// --- Routes ------------------------------------------------------------------------

async function signUp(req, res, body) {
  const name = text(body.name, 'Name', 80, true);
  const email = parseEmail(body.email);
  const password = parseNewPassword(body.password);
  countAttempt(`signup:${clientIp(req)}`, 20);
  const { salt, hash } = await hashPassword(password);
  const address = { line1: '', line2: '', city: '', state: '', pincode: '' };

  const { account, cookie } = await transaction(async (db) => {
    const [account] = await db(
      `insert into accounts (id, email, name, address, password_salt, password_hash)
       values ($1, $2, $3, $4, $5, $6) on conflict (email) do nothing returning *`,
      [randomBytes(12).toString('hex'), email, name, address, salt, hash]
    );
    if (!account) throw new ApiError(409, 'There is already an account with this email. Log in instead.');
    return { account, cookie: await startSession(req, db, account.id) };
  });
  sendJson(res, 201, publicView(account), cookie);
}

async function logIn(req, res, body) {
  const email = parseEmail(body.email);
  const account = await findByEmail(email);
  await checkPassword(req, email, account, body.password, "That email and password don't match. Please try again.");
  const cookie = await transaction(async (db) => {
    const [current] = await db('select password_hash from accounts where id = $1 for update', [account.id]);
    // The password was changed while it was being checked
    if (current?.password_hash !== account.password_hash) throw new ApiError(400, 'Please try again');
    return startSession(req, db, account.id);
  });
  sendJson(res, 200, publicView(account), cookie);
}

async function route(req, res, parts) {
  const { method } = req;
  const [action] = parts;
  if (parts.length > 1) throw new ApiError(404, 'Endpoint not found');

  if (!action && method === 'GET') {
    const account = await readSession(req);
    return sendJson(res, 200, account ? publicView(account) : { account: null });
  }

  const body = await readChange(req);

  if (action === 'signup' && method === 'POST') return signUp(req, res, body);
  if (action === 'login' && method === 'POST') return logIn(req, res, body);

  if (action === 'logout' && method === 'POST') {
    const hash = sessionHash(req);
    if (hash) await query('delete from sessions where token_hash = $1', [hash]);
    return sendJson(res, 200, { account: null }, cookieHeader(req, '', 0));
  }

  const account = await requireAccount(req);

  if (action === 'bag' && method === 'PUT') {
    // Another tab may have switched to a different customer
    if (body.accountId !== account.id) throw new ApiError(401, 'Please log in again');
    const cart = JSON.stringify(parseCart(body.cart));
    const saved = JSON.stringify(parseSaved(body.saved));
    const [updated] = await query('update accounts set cart = $2, saved = $3 where id = $1 returning *', [
      account.id,
      cart,
      saved
    ]);
    if (!updated) throw new ApiError(401, 'Please log in again');
    return sendJson(res, 200, publicView(updated));
  }

  if (!action && method === 'PATCH') {
    const { name, phone, address } = parseDetails({ ...account, ...body });
    const [updated] = await query(
      'update accounts set name = $2, phone = $3, address = $4 where id = $1 returning *',
      [account.id, name, phone, address]
    );
    if (!updated) throw new ApiError(401, 'Please log in again');
    return sendJson(res, 200, publicView(updated));
  }

  if (action === 'password' && method === 'POST') {
    const next = parseNewPassword(body.newPassword);
    await checkPassword(req, account.email, account, body.currentPassword, 'Your current password is not correct');
    await savePassword(account.id, next, sessionHash(req));
    return sendJson(res, 200, publicView(account));
  }

  if (!action && method === 'DELETE') {
    await checkPassword(req, account.email, account, body.password, 'Your password is not correct');
    await query('delete from accounts where id = $1', [account.id]);
    return sendJson(res, 200, { account: null }, cookieHeader(req, '', 0));
  }

  throw new ApiError(404, 'Endpoint not found');
}

export const handleAccountApi = apiHandler(['account'], route);
