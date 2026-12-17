// Vercel serverless function: stores every app record in Neon (Postgres).
import { neon } from '@neondatabase/serverless';
import { createHash, timingSafeEqual } from 'node:crypto';

const COLLS = new Set(['orders','products','coupons','expenses','fixed','vendors','broadcasts','audit','optout','drawer','settings','meta']);
let ready;

const hash = s => createHash('sha256').update(String(s)).digest();

async function setup(sql) {
  await sql`CREATE SEQUENCE IF NOT EXISTS app_rev`;
  await sql`CREATE TABLE IF NOT EXISTS app_records (
    coll text NOT NULL, id text NOT NULL, data jsonb,
    deleted boolean NOT NULL DEFAULT false, rev bigint NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (coll, id))`;
  await sql`CREATE INDEX IF NOT EXISTS app_records_rev ON app_records (rev)`;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const { DATABASE_URL, ADMIN_USER, ADMIN_PASS } = process.env;
  if (!DATABASE_URL || !ADMIN_USER || !ADMIN_PASS)
    return res.status(503).json({ error: 'DATABASE_URL / ADMIN_USER / ADMIN_PASS not set' });
  // the browser sends SHA-256 of "username:password", never the password itself
  const expected = hash(ADMIN_USER.trim().toLowerCase() + ':' + ADMIN_PASS).toString('hex');
  if (!timingSafeEqual(hash(req.headers['x-sync-key'] || ''), hash(expected))) {
    await new Promise(r => setTimeout(r, 800)); // slows down password guessing
    return res.status(401).json({ error: 'Wrong username or password' });
  }

  try {
    const sql = neon(DATABASE_URL);
    ready ||= setup(sql).catch(e => { ready = null; throw e; });
    await ready;

    if (req.method === 'GET') {
      const since = Number(req.query.since) || 0;
      const rows = await sql`SELECT coll, id, data, deleted, rev FROM app_records
        WHERE rev > ${since} ORDER BY rev LIMIT 1000`;
      return res.status(200).json({ rows });
    }

    if (req.method === 'POST') {
      const ops = req.body?.ops;
      const valid = o => o && COLLS.has(o.c) && (o.clear || (typeof o.id === 'string' && (o.del || o.d !== undefined)));
      if (!Array.isArray(ops) || ops.length > 500 || !ops.every(valid))
        return res.status(400).json({ error: 'Bad request' });

      // The lock makes writes commit in rev order, so no device misses a change.
      const q = [sql`SELECT pg_advisory_xact_lock(424242)`];
      for (const o of ops) {
        if (o.clear) q.push(sql`UPDATE app_records SET deleted = true, data = NULL, rev = nextval('app_rev'), updated_at = now()
          WHERE coll = ${o.c} AND NOT deleted`);
        else q.push(sql`INSERT INTO app_records (coll, id, data, deleted, rev)
          VALUES (${o.c}, ${o.id}, ${o.del ? null : JSON.stringify(o.d)}::jsonb, ${!!o.del}, nextval('app_rev'))
          ON CONFLICT (coll, id) DO UPDATE SET data = EXCLUDED.data, deleted = EXCLUDED.deleted,
            rev = EXCLUDED.rev, updated_at = now()`);
      }
      await sql.transaction(q);
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Database error' });
  }
}
