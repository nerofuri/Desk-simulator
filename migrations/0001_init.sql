-- CORP LIFE SIMULATOR · D1 schema v1
-- Every table is keyed by user_id; the API only ever reads/writes rows for the signed-in user.

CREATE TABLE IF NOT EXISTS users (
  id            TEXT PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name          TEXT NOT NULL,
  pw_hash       TEXT NOT NULL,          -- PBKDF2-SHA256, base64
  pw_salt       TEXT NOT NULL,
  recovery_hash TEXT NOT NULL,          -- SHA-256 of the one-time recovery code
  created_at    INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,          -- SHA-256 of the cookie token; raw token never stored
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

-- Whole game state (all career profiles) as one JSON document per user.
CREATE TABLE IF NOT EXISTS saves (
  user_id  TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  json     TEXT NOT NULL,
  saved_at INTEGER NOT NULL,
  version  INTEGER NOT NULL DEFAULT 1
);

-- Rolling backups: the API keeps the last 5 versions of each save.
CREATE TABLE IF NOT EXISTS save_backups (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id  TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  json     TEXT NOT NULL,
  saved_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_backups_user ON save_backups(user_id, saved_at);

-- CV files live in private R2; this table holds metadata only.
CREATE TABLE IF NOT EXISTS cvs (
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  career      TEXT NOT NULL CHECK (career IN ('cs','it','va')),
  r2_key      TEXT NOT NULL,
  filename    TEXT NOT NULL,
  mime        TEXT NOT NULL,
  size        INTEGER NOT NULL,
  uploaded_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, career)
);

-- AI usage counters for quota enforcement and monitoring.
CREATE TABLE IF NOT EXISTS ai_usage (
  user_id TEXT NOT NULL,
  day     TEXT NOT NULL,
  calls   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);

-- Lightweight error log for monitoring.
CREATE TABLE IF NOT EXISTS errors (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  at      INTEGER NOT NULL,
  route   TEXT,
  message TEXT
);
