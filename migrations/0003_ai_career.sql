-- Allow the AI Training & Data Operations career ('ai') to store CVs.
-- SQLite cannot change a CHECK constraint in place, so the table is rebuilt with every row kept.
-- (The API also applies this automatically the first time an AI-career CV is uploaded.)
CREATE TABLE IF NOT EXISTS cvs_new (
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  career      TEXT NOT NULL CHECK (career IN ('cs','it','va','ai')),
  r2_key      TEXT NOT NULL,
  filename    TEXT NOT NULL,
  mime        TEXT NOT NULL,
  size        INTEGER NOT NULL,
  uploaded_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, career)
);
INSERT OR IGNORE INTO cvs_new SELECT user_id, career, r2_key, filename, mime, size, uploaded_at FROM cvs;
DROP TABLE cvs;
ALTER TABLE cvs_new RENAME TO cvs;
