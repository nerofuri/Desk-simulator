-- Career record (step 5). The API also creates these on first use, so pasting this is optional.
CREATE TABLE IF NOT EXISTS weekly_reviews (user_id TEXT NOT NULL, career TEXT NOT NULL, week INTEGER NOT NULL, company TEXT NOT NULL, role TEXT, score INTEGER NOT NULL, metrics TEXT, at INTEGER NOT NULL, PRIMARY KEY (user_id, career, week));
CREATE TABLE IF NOT EXISTS employment_history (user_id TEXT NOT NULL, career TEXT NOT NULL, company TEXT NOT NULL, start_week INTEGER NOT NULL, title TEXT, end_week INTEGER, status TEXT, weeks INTEGER, avg INTEGER, reference TEXT, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, career, company, start_week));
CREATE INDEX IF NOT EXISTS idx_reviews_user ON weekly_reviews (user_id, career, week);
