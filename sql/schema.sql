-- Run once on your Neon / Postgres database (Vercel Postgres, Neon console, etc.)
CREATE TABLE IF NOT EXISTS subscribers (
  id            BIGSERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  consented_at  TIMESTAMPTZ NOT NULL,
  consent_version TEXT NOT NULL DEFAULT 'waitlist-v1',
  source        TEXT NOT NULL DEFAULT 'waitlist',
  unsub_token   TEXT NOT NULL UNIQUE,
  unsubscribed_at TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS subscribers_active_idx
  ON subscribers (unsubscribed_at)
  WHERE unsubscribed_at IS NULL;
