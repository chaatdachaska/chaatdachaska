-- Neon (Postgres) schema. api/sync.js creates this automatically on the first request;
-- run it by hand in the Neon SQL editor only if you want to create it beforehand.
CREATE SEQUENCE IF NOT EXISTS app_rev;

CREATE TABLE IF NOT EXISTS app_records (
  coll       text        NOT NULL,             -- orders, products, coupons, expenses, ...
  id         text        NOT NULL,
  data       jsonb,
  deleted    boolean     NOT NULL DEFAULT false,
  rev        bigint      NOT NULL,             -- used by devices to fetch only new changes
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (coll, id)
);

CREATE INDEX IF NOT EXISTS app_records_rev ON app_records (rev);
