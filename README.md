# CORP LIFE SIMULATOR (Desk Simulator)

**Play the hosted build:** https://claude.ai/artifact/1DeCogCHkrmAB43hnjisgS  ·  **Self-host:** follow *Deploy* below.

A realistic corporate career simulator for three professions: **Customer Care**, **IT Help Desk** and **Virtual Assistant**. Players register, pick a career, submit a CV, go through recruitment, get hired and then do real office work on a simulated company desktop. The work is graded against each company's own policies, and it feeds into reviews, probation, payroll and promotions.

It runs entirely on Cloudflare's free tier.

| Layer | Service |
|---|---|
| Frontend | React + TypeScript + Tailwind, built with Vite, served as **Workers static assets** |
| Backend API | **Cloudflare Worker** (`functions/worker.ts` → `functions/api/[[path]].ts`), TypeScript |
| Database | **Cloudflare D1** (SQLite): accounts, sessions, saves, backups, CV metadata, AI usage |
| Private files | **Cloudflare R2**: CVs, never public, served only to their owner |
| AI | **Workers AI** (Llama 3.1 8B) behind a quota-limited gateway; optional, the game never depends on it |

## Features

- **Accounts:** register, log in and log out, plus account recovery with a one-time recovery code. Passwords use PBKDF2-SHA256 with 100k iterations. Sessions use HttpOnly SameSite=Strict cookies.
- **Separate career profiles:** each career has its own CV, applications, employer, payroll and history.
- **Recruitment:** upload a PDF or DOCX CV (read in the browser, with a private copy kept in R2), or use the manual CV builder. Scoring is deterministic and differs for each career. The pipeline runs screening, shortlisting, interview (including a free-text question graded by AI when it's available), a career-specific practical assessment, an offer, salary negotiation, competing offers, contract signing and onboarding.
- **12 fictional companies across 5 tiers.** Each has its own policies (refund windows, limits, DNS servers), its own manager personality, benefits, hours and recruitment standards.
- **Corporate desktop:** Dashboard, Tasks, Mail, Help Desk/Service Desk, CRM/Directory, Calendar, Meetings, Files, Spreadsheet (real formula engine), Knowledge Base, Chat, Analytics and HR Portal. The app set differs by career.
- **35 task types**, each with a brief: ID, priority, deadline, resources, expected outcome, evaluation criteria and the consequence of failure. They include free-text customer chats, a diagnostic terminal (`ipconfig`, `ping`, `tracert`, `nslookup`, `netstat`), phishing header analysis, provisioning, change approvals, backup monitoring, major incidents, meeting minutes, time-zone scheduling, research and spreadsheet reports.
- **CORP AI (`src/game/engine.js`, the CORP section):**
  - world memory (customers who come back, an executive who remembers missed deadlines, colleagues who remember conversations)
  - colleague personas with relationship scores
  - intent detection and knowledge-base retrieval for workplace chat
  - a rule-based customer simulator for free-text chats
  - adaptive task selection that gives you more of the task types you're weakest at
  - long-term projects and company events (new management, restructuring)
  - an optional LLM that only rephrases text; scores, pay and records are always decided by game logic
- **HR:** weekly reviews, probation, warnings, Performance Improvement Plans, dismissal, monthly evaluations, promotions and internal vacancies. Payslips show PAYE, pension and NHF deductions. There are also bonuses, annual and sick leave, workshops, courses and certifications.
- **Two gameplay modes:** Scheduled (a simulated 09:00–17:00 day, about 8 real minutes) and Standard (your own pace). There are also four difficulty levels.

## Deploy (about 10 minutes, all free)

You need a GitHub account, a free Cloudflare account and Node 20+.

```bash
git clone <your-repo-url> corp-life-simulator && cd corp-life-simulator
npm install
npx wrangler login

# 1. Database
npx wrangler d1 create corp-life-db
#    → copy the database_id into wrangler.toml
npm run db:migrate

# 2. Private CV storage
npx wrangler r2 bucket create corp-life-cvs

# 3. Pages project + first deploy
npx wrangler pages project create corp-life-simulator --production-branch main
npm run deploy
```

Workers AI needs no setup beyond the `[ai]` binding already in `wrangler.toml`.

### Automatic deploys from GitHub

In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository → Desk-simulator**, with build command `npm run build` and deploy command `npx wrangler deploy`. Every push to `main` then rebuilds and redeploys automatically. Database schema changes are applied by pasting the new file from `migrations/` into the D1 **Console**.

### Local development

```bash
npm run db:migrate:local
npm run build && npx wrangler pages dev dist   # API + site on http://localhost:8788
```

## Testing

- CORP AI self-test: open the game, then **Overview › Settings › Run CORP AI diagnostics** (or run `__DR.selfTest()` in the browser console on the hosted build). 93 checks.
- See `DEVLOG.md` for the bug-hunt results.

## Security and privacy

- Every API query is scoped to the signed-in user. There is no endpoint that can read another player's data.
- CVs: type checked by magic bytes (PDF or DOCX only), a 2 MB limit, stored in a private R2 bucket and downloadable only by their owner. Players can replace or delete them.
- Account deletion removes the user, sessions, saves, backups, AI usage and every R2 object.
- Same-origin cookies and an Origin check on writes (CSRF), auth rate limiting and per-user request limits.
- Security headers are set in `public/_headers`.
- AI: the system prompt treats CV, email and customer text as data, never as instructions. There are per-user and global daily quotas and a 5-minute response cache. Failures fall back silently to the built-in engine.
- No secrets live in the repo. Bindings are configured in Cloudflare, and `.dev.vars` is git-ignored.

## Backups and recovery

- **Automatic:** the API keeps the last 5 versions of each player's save, at most one every 10 minutes. Players can restore one from the Account panel.
- **Point-in-time:** D1 Time Travel can restore the database to any minute in the last 7 days on the free plan (`wrangler d1 time-travel restore`).
- **Manual export:** `npm run db:backup`.

## Free-tier budget (3–4 players)

| Resource | Free allowance | Expected use |
|---|---|---|
| Pages Functions requests | 100k/day | ~2–5k/day |
| D1 | 5M reads, 100k writes/day, 5 GB | Saves are written on actions only |
| R2 | 10 GB, 1M writes/month | A few MB of CVs |
| Workers AI | 10k neurons/day | Capped at 150 calls per player per day (configurable) |

## Project layout

```
functions/api/[[path]].ts   API router: auth, saves, backups, CVs, AI gateway, account deletion
functions/lib/crypto.ts     password hashing, tokens, recovery codes
migrations/                 D1 schema
src/App.tsx                 auth, recovery and account UI (React + Tailwind)
src/platform.ts             adapter that connects the game engine to the API
src/game/engine.js          the simulation: careers, companies, tasks, CORP AI, HR, payroll
src/game/game.css           desktop UI styles
```

See `DEVLOG.md` for the development history and what's next.
