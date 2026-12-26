CREATE TABLE IF NOT EXISTS projects (
  id text PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9-]{1,80}$'),
  content jsonb NOT NULL,
  published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  revision integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now()
);
-- Each project has its own public address, /work/<slug>.
CREATE UNIQUE INDEX IF NOT EXISTS projects_slug ON projects (COALESCE(content->>'slug', id));
-- One row per limited action and client address, for example "login:203.0.113.7".
CREATE TABLE IF NOT EXISTS rate_limits (
  key text PRIMARY KEY,
  hits integer NOT NULL DEFAULT 0,
  window_start timestamptz NOT NULL DEFAULT now()
);
-- Replaced by rate_limits: one shared counter let anyone lock the owner out.
DROP TABLE IF EXISTS admin_login_limit;
