// Data layer. Uses real PostgreSQL when DATABASE_URL is set (Render),
// falls back to an in-memory Postgres emulation (pg-mem) for local dev/tests.
const crypto = require('crypto');

let query;
let usingMemory = false;

async function init() {
  if (process.env.DATABASE_URL) {
    const { Pool } = require('pg');
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : undefined,
      max: 5,
    });
    query = (text, params) => pool.query(text, params);
  } else {
    usingMemory = true;
    const { newDb, DataType } = require('pg-mem');
    const db = newDb();
    db.public.registerFunction({ name: 'now', returns: DataType.timestamptz, implementation: () => new Date() });
    const adapter = db.adapters.createPg();
    const pool = new adapter.Pool();
    query = (text, params) => pool.query(text, params);
    console.log('[db] DATABASE_URL not set - using in-memory database (data resets on restart)');
  }
  await migrate();
}

async function migrate() {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
  try { await query(`ALTER TABLE users ADD COLUMN plan TEXT NOT NULL DEFAULT 'starter'`); } catch (e) { /* already exists */ }
  await query(`CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower ON users (lower(email))`);
  await query(`
    CREATE TABLE IF NOT EXISTS sites (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      template TEXT NOT NULL,
      project JSONB,
      html TEXT NOT NULL DEFAULT '',
      css TEXT NOT NULL DEFAULT '',
      settings JSONB NOT NULL DEFAULT '{}',
      status TEXT NOT NULL DEFAULT 'draft',
      published_html TEXT,
      published_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
  await query(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      site_id TEXT NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      price NUMERIC(12,2) NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'EGP',
      image_url TEXT NOT NULL DEFAULT '',
      stock INT NOT NULL DEFAULT 0,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      position INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
}

const id = () => crypto.randomUUID();

module.exports = { init, query: (t, p) => query(t, p), id, isMemory: () => usingMemory };
