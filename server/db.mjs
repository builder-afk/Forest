/**
 * The Postgres database (Neon). The connection link comes from DATABASE_URL, in the
 * environment or in the .env file. Missing tables are created on first use.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

try {
  process.loadEnvFile(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.env'));
} catch (err) {
  if (err.code !== 'ENOENT') throw err; // no .env file: use the environment as it is
}

pg.types.setTypeParser(pg.types.builtins.NUMERIC, Number);

const SCHEMA = `
  create table if not exists accounts (
    id text primary key,
    email text not null unique,
    name text not null,
    phone text not null default '',
    address jsonb not null default '{}',
    password_salt text not null,
    password_hash text not null,
    is_owner boolean not null default false,
    cart jsonb not null default '[]',
    saved jsonb not null default '[]',
    created_at timestamptz not null default now()
  );
  create table if not exists sessions (
    token_hash text primary key,
    account_id text not null references accounts on delete cascade,
    expires_at timestamptz not null
  );
  create index if not exists sessions_account on sessions (account_id);

  create table if not exists shops (
    id text primary key,
    slug text not null unique,
    name text not null,
    tagline text not null,
    bio text not null,
    location text not null,
    logo text not null,
    key_hash text not null,
    created_at timestamptz not null default now()
  );
  create table if not exists shop_products (
    id text primary key,
    shop_id text not null references shops on delete cascade,
    slug text not null unique,
    stock integer not null check (stock >= 0),
    details jsonb not null,
    created_at timestamptz not null default now()
  );
  create index if not exists shop_products_shop on shop_products (shop_id);

  -- Orders keep their own copy of names, prices and the address, so later edits don't change them.
  create table if not exists orders (
    id text primary key,
    account_id text references accounts on delete set null,
    checkout_id text not null,
    name text not null,
    email text not null,
    phone text not null,
    address jsonb not null,
    promo_code text not null,
    payment_method text not null,
    created_at timestamptz not null default now(),
    unique (account_id, checkout_id)
  );
  create index if not exists orders_created on orders (created_at desc);
  create table if not exists order_items (
    order_id text not null references orders on delete cascade,
    position integer not null,
    shop_id text references shops on delete set null,
    product_id text not null,
    name text not null,
    flavor text not null,
    size text not null,
    image text not null,
    quantity integer not null check (quantity > 0),
    unit_price numeric(12, 2) not null,
    discount numeric(12, 2) not null,
    shipping numeric(12, 2) not null,
    is_subscription boolean not null,
    status text not null default 'placed' check (status in ('placed', 'shipped', 'delivered', 'cancelled')),
    primary key (order_id, position)
  );
  create index if not exists order_items_shop on order_items (shop_id);

  -- How the store's customers pay and are kept informed
  alter table shops add column if not exists whatsapp text not null default '';
  alter table shops add column if not exists email text not null default '';
  alter table shops add column if not exists joins_offers boolean not null default false;
  alter table order_items add column if not exists is_paid boolean not null default false;
  create table if not exists settings (name text primary key, value text not null);

  create table if not exists subscriptions (
    id text primary key,
    account_id text not null references accounts on delete cascade,
    first_order_id text not null references orders on delete cascade,
    product_id text not null,
    flavor_id text not null,
    size_id text not null,
    name text not null,
    flavor text not null,
    size text not null,
    image text not null,
    quantity integer not null check (quantity > 0),
    next_at timestamptz not null,
    is_active boolean not null default true,
    note text not null default '',
    created_at timestamptz not null default now()
  );
  create index if not exists subscriptions_due on subscriptions (next_at) where is_active;
  create index if not exists subscriptions_account on subscriptions (account_id);
  alter table order_items add column if not exists subscription_id text references subscriptions on delete set null;

  create table if not exists uploads (
    file text primary key,
    shop_id text not null references shops on delete cascade,
    data bytea not null,
    created_at timestamptz not null default now()
  );
  create index if not exists uploads_shop on uploads (shop_id);

  -- Seller products go live only after the store owner approves them. live_details is the
  -- approved version customers see; details is the seller's latest version.
  alter table shop_products add column if not exists live_details jsonb;
  alter table shop_products add column if not exists review text not null default 'pending'
    check (review in ('pending', 'approved', 'rejected'));
  alter table shop_products add column if not exists review_note text not null default '';
  alter table shop_products add column if not exists changed_at timestamptz not null default now();
  create index if not exists shop_products_pending on shop_products (changed_at) where review = 'pending';
`;

let pool;
let ready;

function getPool() {
  if (pool) return pool;
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing. Copy .env.example to .env and add your Neon connection link.');
  }
  const url = new URL(process.env.DATABASE_URL);
  // Encrypt the connection and check that it really is the database server
  if (url.searchParams.get('sslmode') === 'require') url.searchParams.set('sslmode', 'verify-full');
  pool = new pg.Pool({ connectionString: url.href, max: 10, connectionTimeoutMillis: 15_000 });
  // Neon closes idle connections; the pool opens new ones when needed
  pool.on('error', (err) => console.error('[Database]', err.message));
  return pool;
}

async function createTables() {
  const db = await getPool().connect();
  try {
    await db.query('begin');
    // One server at a time, if several start together
    await db.query('select pg_advisory_xact_lock(7204118)');
    await db.query(SCHEMA);
    await db.query('commit');
  } catch (err) {
    await db.query('rollback').catch(() => {});
    throw err;
  } finally {
    db.release();
  }
}

async function connected() {
  ready ??= createTables();
  try {
    await ready;
  } catch (err) {
    ready = undefined; // try again on the next request
    throw err;
  }
  return getPool();
}

/** Runs one statement and returns its rows. */
export async function query(text, params) {
  return (await (await connected()).query(text, params)).rows;
}

/** Runs several statements that either all take effect or none do. */
export async function transaction(task) {
  const client = await (await connected()).connect();
  let broken;
  try {
    await client.query('begin');
    const result = await task(async (text, params) => (await client.query(text, params)).rows);
    await client.query('commit');
    return result;
  } catch (err) {
    await client.query('rollback').catch((rollbackError) => {
      broken = rollbackError;
    });
    throw err;
  } finally {
    client.release(broken);
  }
}

export const closeDatabase = () => pool?.end();
