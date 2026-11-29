-- Server-side grading for AI Training tasks, and review metadata for consistency checks.
-- (The API also creates these automatically if they are missing.)
CREATE TABLE IF NOT EXISTS task_scores (
  user_id      TEXT NOT NULL,
  seed         TEXT NOT NULL,
  career       TEXT NOT NULL,
  week         INTEGER NOT NULL,
  type         TEXT NOT NULL,
  score        INTEGER NOT NULL,
  client_score INTEGER,
  at           INTEGER NOT NULL,
  PRIMARY KEY (user_id, seed)
);
CREATE INDEX IF NOT EXISTS idx_task_scores_at ON task_scores (user_id, at);
-- weekly_reviews gains level / verified / unverified columns; the API adds them at runtime (ALTER TABLE is not idempotent in SQLite).
-- Careers are validated in code; drop the old CHECK on cvs so new careers can store CVs.
CREATE TABLE IF NOT EXISTS cvs_v2 (
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  career      TEXT NOT NULL,
  r2_key      TEXT NOT NULL,
  filename    TEXT NOT NULL,
  mime        TEXT NOT NULL,
  size        INTEGER NOT NULL,
  uploaded_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, career)
);
INSERT OR IGNORE INTO cvs_v2 SELECT user_id, career, r2_key, filename, mime, size, uploaded_at FROM cvs;
DROP TABLE cvs;
ALTER TABLE cvs_v2 RENAME TO cvs;
