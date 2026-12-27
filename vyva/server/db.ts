import { mkdirSync } from 'node:fs';
export interface Db { q<T = Record<string, any>>(sql: string, p?: unknown[]): Promise<T[]>; tx<T>(fn: (q: Db['q']) => Promise<T>): Promise<T>; close(): Promise<void> }
export async function openDb(url?: string, dir?: string): Promise<Db> {
  if (url) {
    const { default: pg } = await import('pg'); pg.types.setTypeParser(20, Number);
    const local = /@(127\.[\d.]+|[^.@/:]+)[:/]/.test(url); /* nome sem ponto = rede privada (Docker, Render interno) */ const pool = new pg.Pool({ connectionString: url, max: 8, ...(local || /sslmode=/.test(url) ? {} : { ssl: true }) }); pool.on('error', (e) => console.error('pg', e.message));
    return { q: async (s, p) => (await pool.query(s, p as any[])).rows as any, tx: async (fn) => { const c = await pool.connect(); try { await c.query('begin'); const r = await fn(async (s, p) => (await c.query(s, p as any[])).rows as any); await c.query('commit'); return r; } catch (e) { await c.query('rollback').catch(() => {}); throw e; } finally { c.release(); } }, close: () => pool.end() };
  }
  const { PGlite } = await import('@electric-sql/pglite'); if (dir) mkdirSync(dir, { recursive: true }); const lite = new PGlite(dir);
  return { q: async (s, p) => (await lite.query(s, p as any[])).rows as any, tx: (fn) => lite.transaction((t) => fn(async (s, p) => (await t.query(s, p as any[])).rows as any)) as any, close: () => lite.close() };
}
const SQL = [
  `create table if not exists users(id text primary key, email text unique not null, pass text not null, created timestamptz not null default now())`,
  `create table if not exists auth(hash text primary key, user_id text not null references users(id) on delete cascade, expires timestamptz not null, agent text)`,
  `create index if not exists auth_user on auth(user_id)`,
  `create sequence if not exists rec_seq`,
  `create table if not exists records(user_id text not null references users(id) on delete cascade, c text not null, id text not null, data bytea, updated bigint not null, seq bigint not null, primary key(user_id,c,id))`,
  `create index if not exists rec_pull on records(user_id,seq)`,
  `create table if not exists photos(user_id text not null references users(id) on delete cascade, id text not null, mime text not null, data bytea not null, created timestamptz not null default now(), primary key(user_id,id))`,
  `create table if not exists push(endpoint text primary key, user_id text not null references users(id) on delete cascade, sub text not null, created timestamptz not null default now())`,
  `create table if not exists tokens(id text primary key, user_id text not null references users(id) on delete cascade, name text not null, hash text unique not null, created timestamptz not null default now(), used timestamptz)`,
  `create table if not exists sent(user_id text not null references users(id) on delete cascade, key text not null, at timestamptz not null default now(), primary key(user_id,key))`,
  `create table if not exists timers(user_id text primary key references users(id) on delete cascade, at bigint not null, body text not null)`,
  `create table if not exists usage(user_id text not null references users(id) on delete cascade, day text not null, n int not null, primary key(user_id,day))`,
];
export async function migrate(db: Db) { for (const s of SQL) await db.q(s); }
