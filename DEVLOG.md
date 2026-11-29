# Development log

## 2026-11-29: Company recruitment, CORP OS, achievements, portfolio

- Company-specific recruitment: profiles for all 29 employers (products, customers, challenge, compliance, key metric, internal tool, approvals, documentation, escalation). Each interview includes a question about that company (templates rotated, never repeated once used); a persistent question history with word fingerprints catches reworded repeats and rotates the least-used questions back first. Recruiter personality and question mix follow the company culture; panels have named members who ask about their own area; case studies follow the industry; a job details page shows duties, salary, software, culture and the company's recruitment plan. The AI can write a fresh company question when the bank is exhausted (validated rubric and model answer on the server).
- Company onboarding: each employer's procedures and a 5-question knowledge check built from its own policies (wrong options come from other companies). 4 of 5 to pass, with retries and explanations.
- CORP OS (IT): a sandboxed workstation app with windows, taskbar and Start menu; Command Prompt (ping, ipconfig, tracert, nslookup, netstat, systeminfo, whoami, hostname, tasklist, getmac, sc, dir, type, help, cls; anything else refused), Network Monitor, Log Viewer, Software and Device Managers, System Monitor, File Explorer with runbooks, Code Editor with a debugging exercise, Browser (internal pages only), Settings and KB. Tools unlock with level. Three new assignments (network outage, failed update, suspicious sign-in; 9 variants) are graded on diagnosis, approved fix, recorded evidence and notes.
- Achievement Centre: 48 achievements in 7 categories with rarity, progress, hidden ones and cosmetic rewards (badges, titles, themes, decorations). Unlocks are stored once on the server (new achievements table); those the server has records for (reviews, verified tasks, employment) are checked against them first.
- Certificates now need a practical (80%+) after the written exam; workplace awards come from weekly reviews; a professional portfolio shows the timeline, standout work, certificates, awards, training and employment.

## 2026-11-29: Recruitment, assessment and job readiness

- Interview bank grows from 36 to 124 questions (6 careers × 10 categories × 5 seniority bands: entry, junior, mid, senior, management), each with a rubric, follow-up prompts, a model answer and why it works.
- Questions are chosen by career, position level (CV experience or the level already held), company tier (top tiers stretch one band), stage and category mix; seen questions and same-meaning "families" are avoided.
- Exam mode (real applications): after each stage, question-by-question feedback: your answer, what you got right, what was missing, a stronger answer, why it works; partial credit (correct / partly correct / incorrect). Aptitude questions show worked answers; judgement questions show the best answer and why. Feedback is saved with the application record. Decisions list strengths and weaknesses in plain words.
- Learning mode (Practice Centre): practice interviews at any level with hints, instant explanations, retries and AI coaching; a practice test with worked answers. Nothing affects applications or reviews.
- Career Reality Preview for every career: the real job, a typical day, challenges, apps, skills, measurement and path, plus a real sample task with step-by-step guidance and feedback.
- Academy lessons for Customer Care, IT and VA (5 each); lesson answers now explain why and link to a practice task.
- Practical assessments are set at the position's level. Onboarding is a 7-step walkthrough (role, team, apps, key policies with this company's numbers, measurement, first weeks). Shift 1 is guided (60% of tasks, 1.6× time, step-by-step hints), shift 2 independent (80%, 1.25×), then standard.
- Recommendations from weak task types, application criteria and practice categories, with progress since first recommended.
- AI (Cloudflare first, Gemini fallback): rewords questions without changing meaning or numbers, asks one probing follow-up after a complete answer, and coaches in practice. All validated on the server; the AI never scores or decides hiring.

## 2026-11-29: Career & character intelligence

- One shared AI brain for Cloudflare Workers AI (first) and Google Gemini (fallback); both get the same knowledge and the same reply checks. No AI means built-in lines; nothing official ever depends on the AI.
- Knowledge modules (`functions/api/brain.ts`, editable and versioned in AI admin): core rules, workplace world, six career profiles (responsibilities, terms, evaluation criteria, people around them), five company-tier profiles, and one module per kind of speaker: customer, coworker, manager, executive, interviewer, CV reader, coworker heads-up, task context (JSON), review comment.
- Personality library: 13 customer types, 11 coworker types, 5 manager styles; the game's own style names map onto them. Customers get a stable personality (not every customer is angry).
- The server reads the player's real career, company, level and title from their save, and managers get the server's own weekly-review record. Browser-supplied records and memories are ignored.
- Character memory on the server (`ai_char_log`, last 8 lines per character per player): characters recall earlier conversations and are told not to repeat their openings; near-duplicates are blocked.
- Structured outputs are validated: task context must be JSON, can't add numbers or references that aren't in the task title, and never sees the answer key; review comments and heads-ups can only use the record's numbers.
- In the game: "Why it matters" business context on opened tasks (up to 6 a shift), one career-specific coworker heads-up per shift at most, the weekly review comment in the manager's voice, and coworker/manager/executive chat with personality, department, validated relationship events and what was said.
- AI admin: compare Cloudflare and Gemini side by side, run one situation across all six careers, pick company tier, title and personality, inspect parsed JSON, see repeated lines and rejected replies; 14 knowledge tests run in parallel.
- Removed an unreleased, uncommitted Sales career found in the working files (owner's decision).

## 2026-11-28: v1.0

### Phase 1: Foundation ✅
- Cloudflare Pages + Functions project, D1 schema (`migrations/0001_init.sql`), R2 CV storage, GitHub Actions deploy.
- Accounts: register, log in, log out, recovery code, account deletion. Sessions stored as hashes.
- Career selection with independent profiles. Deterministic CV scoring per career. PDF/DOCX extraction (pdf.js / mammoth) plus optional AI extraction limited to evidenced skills.
- Recruitment: screening, shortlisting, interview, career-specific assessment, offer, negotiation, contract, onboarding. Rejection emails include feedback.

### Phase 2: Career environments ✅
- Separate app sets per career. 35 task types across Customer Care, IT and VA.
- Free-text customer chat graded by deterministic rules. Diagnostic terminal. Q&A troubleshooting.

### Phase 3: Corporate environment ✅
- Dashboard (KPIs against targets, priorities, manager task board, project status, IT system status).
- Mail, Calendar, Meetings (stand-up, minutes), Files (folders, classification, previews), Spreadsheet (safe formula parser), Directory/CRM, Chat with channels and DMs, Notifications centre.

### Phase 4: CORP AI ✅ (first version)
- World memory, personas, intent detection, knowledge-base retrieval, customer simulator, adaptive task selection, projects, company events.
- LLM gateway with quota, cache and silent fallback. AI never sets scores, pay, promotions or records.

### Phase 5: Career development ✅
- Weekly and monthly reviews, probation, warnings, PIP, dismissal, promotions, internal vacancies, payslips (PAYE, pension, NHF), bonuses, annual and sick leave, courses, certifications, workshops.

### Phase 6: Finalisation (partial)
- ✅ Automated tests: every task type scores 100% with correct answers; random-answer sweeps; full career flow; API auth, isolation, CSRF, file-type and deletion checks against local D1/R2.
- ⏳ Not done: mobile layout (desktop only for now), load testing, AI quota testing against live Workers AI, hourly-pay contracts.

## 2026-11-28: v1.1, CORP AI v2
- Scored intent classification (12 intents), stemmed and synonym-aware knowledge-base retrieval weighted by how rare each term is.
- Message analysis understands negation ("I can't refund" is a refusal, not an action), rudeness, copy-paste replies and over-promising.
- Customer simulator: 6 scripts, varied lines, patience and walk-outs, returning customers start angrier.
- Free-text interview answers graded by deterministic rubrics. An LLM (if available) only rewords the feedback.
- Manager notices three-week trends.
- Self-test suite `CORP.selfTest()` (93 checks across 10 areas), also runnable in-game from Overview › Settings › Run CORP AI diagnostics. 93/93 on 10 consecutive runs.
- Fixed: chat scores were capped at 68% for scripts without verification; self-referencing spreadsheet cells now return #CYCLE.

## 2026-11-28: v1.2, bug hunt
Simulated 34-week careers in all three professions (about 100 weeks of play): hiring, probation, warnings, PIP, dismissal, re-hiring, promotions, payslips, bonuses, projects, management changes. Plus 18 scenario tests through the real UI (full shifts graded through every task form, reload mid-shift, resume, leave, sick leave, offer expiry, internal promotion, dismissal).

Fixed:
- A weekly review could announce a PIP and a dismissal at the same time. Probation and PIP outcomes are now decided before any new PIP.
- A company that fired you could rehire you immediately. There is now a 12-week block with an explanation in the rejection email.
- Dismissal or resignation mid-month paid nothing for those weeks. A pro-rata final payslip is now issued.
- Job offers never expired. Unanswered offers now lapse, with an email.
- No message when you reach a company's most senior role. Players are now told that larger firms can take them further.
- Mid-shift progress could be lost on reload. The game now autosaves locally every 15 game minutes.
- Notifications covered the knowledge panel during shifts.

Results: 35/35 task types score 100% with correct answers; 0 crashes in random-answer sweeps; 0 invariant violations over 102 simulated weeks; 18/18 UI scenarios; CORP AI 93/93 (10 consecutive runs).

## Next
1. Mobile-responsive desktop (stacked apps, bottom dock).
2. More scenario packs per career, and recurring meetings with agendas.
3. Server-side validation of weekly results (anti-tamper) by moving HR calculations into the API.

## Spec v3 sections (Nov 2026)
1. Corporate inbox (folders, threads, drafts, attachments, graded replies, phishing) and 8 manager personalities with a 5-attribute relationship.
2. Colleague directory and relationships, probation stages with extension, formal PIP document, incidents with graded statements.
3. Projects with milestones and weekly RAG reports, resignation (notice, letter, counter-offer, handover, exit interview, reference), internal job board and transfers.
4. Live meetings (stand-up, 1:1, team, stakeholder calls) with graded answers and minutes, leave booking, attendance, wellbeing.
5. Data-analysis task with sort, filter and bar chart; company finances (quarters, bonuses, freezes, restructuring/redundancy); welcome-back summary; D1 career record (`weekly_reviews`, `employment_history`, created on first use; see `migrations/0002_career_record.sql`).
AI: the server tries Groq (`GROQ_API_KEY`), then Gemini (`GEMINI_API_KEY`), then Workers AI. Set keys as **Secrets**, never in wrangler.toml. Calls carry only a one-line rule (no long game guide); the client filters any off-script output.

## Long-term engagement (spec v4 part 4)
- 20 achievements unlocked by real accomplishments; Career growth page.
- Certifications unlock new task types (even below their usual level).
- Promotions list new responsibilities; level 2+ adds lead duties and a weekly management meeting.
- Optional weekly objectives (rotate, +2 rep each, no penalty for skipping).
- Personal goals (up to 3) with progress bars.
- Seasonal events keyed to game weeks: training week, recognition week, anniversary, annual reviews, conference, recruitment campaign.

## Game setup and stepping away
- Choosing/switching a career (and once per login) opens Game setup: difficulty, timer (Standard / Relaxed half-speed / No clock), auto-pause delay.
- Shift auto-pauses when the tab is hidden or after 2/5/10 idle minutes (or never); clock jumps are capped.
- Pause button moved next to the clock; phone top bar fixed.
- AI system line now includes a 2-sentence description of the game.

## Career 4: AI Training & Data Operations
- New career (`ai`) with 10-level ladder (AI Training Intern → Head of AI Training Operations); higher-tier firms allow higher titles.
- 8 new AI companies (c19–c26) plus Meridian Health and Orbital Cloud now hire AI trainers. Original logo marks.
- 12 task types, all deterministically graded: labelling (support/intent), entity tagging, image box review, transcript check (browser speech), response evaluation, side-by-side comparison, fact-checking against source docs, prompt lab with live test runs, QA of colleagues' batches, bias & safety review, dataset cleaning, model-error analysis (sheet).
- Five simulated models with consistent weaknesses (Sage-1, Iris Vision, Echo Voice, Scholar Research, Relay Assist).
- Apps: AI Workspace, Annotation Studio, Model Evaluation, Prompt Lab, QA Portal, Dataset Manager, Training Academy, AI Knowledge Base (company-specific guidelines), Performance metrics.
- Recruitment: screen → data literacy → classification → response evaluation → fact-check → annotation → interview/panel, scaled by tier; AI-specific interview bank.
- Training Academy: 11 lessons with examples and checks; some unlock work. Certifications unlock work too.
- Projects, teams, departments, objectives, dilemmas (quality vs target) and stakeholder calls for the career.
- Server: `ai` accepted for records and CVs; cvs CHECK constraint upgraded (migration 0003, also auto-applied on first AI CV upload).

## Procedural tasks, server re-grading, HR and Data Analyst careers
- `aigen.js` + `careergen.js`: one pure generator/grader shared by the browser and the API. Tasks are built from templates (names, places, numbers, errors vary) with exact answer keys; the same seed always rebuilds the same task.
- POST /api/verify: the server rebuilds AI, HR and Data Analyst tasks from their seed and grades the answers itself; first submission stands (no resubmitting to improve); rate-limited. Stored in `task_scores`.
- Weekly reviews (all careers) are checked: score must match the task scores and the published formula (email 15%, meetings 10%, wellbeing penalty), task score ≤ raw grade, verified tasks must match the server grade, one record per week, at most one level a week at the same employer, rate-limited.
- Careers 5 and 6: Human Resources (8 levels) and Data Analyst (7 levels). 3 new companies (c27–c29); most existing companies now hire HR, tier 2+ hire analysts.
- HR work: CV screening (protected characteristics ignored), leave decisions, payroll checks, employee-relations cases, policy emails, interview-question review, records audit, offer-letter check, attrition analysis. Apps: Recruitment, People Records, Leave Manager, Payroll, Employee Relations, HR Handbook.
- Data work: data cleaning, SQL, statistics, chart choice and misleading charts, insight write-ups, dashboard QA, A/B tests, summary tables, KPI pack. Apps: SQL Workbench, Data Prep, Charts & Dashboards, Statistics, Data Standards.
- Two-way-choice tasks are scored with a correction for guessing.
- Migration 0004: task_scores, cvs without the career CHECK (both also applied automatically by the API).

## Logos, full server re-grading, variety, save checks, voice fallback
- Custom logos for all 29 companies (bespoke mark + wordmark lockup; letterhead on offers and onboarding). KoraPay renamed Ledgerline Pay (a real company has a similar name).
- scripts/fetch_logos.py: builds alternative logos from permissively licensed icon sets (brand-logo sets excluded), with attribution.json and a preview gallery.
- Original careers' tasks are generated from a recorded seed; the server runs a headless copy of their task code (functions/api/legacy.js, built from dr/p*.js) and re-grades them. Not verifiable: live AI chats, and cs_cancel / cs_vip (built from the player's customer history).
- Weekly reviews: the server substitutes its own grade for every re-graded task (keeping the game's lateness penalty), recomputes the week and stores that figure. It rejects only impossible submissions.
- Saves: rejected only for impossible content (unknown career, wrong types, impossible money/level/scores). Never rewritten.
- Variety: 6 more support emails, 5 more angry-customer chats, 3 more cancellation reasons, 4 more access requests, 6 more time zones, rebuilt flight rebooking.
- Cross-department tasks: cs_botfix (AI bot misled a customer), it_newhire (HR new-starter access), va_brief (board line from the analytics pack).
- HR and Data Analyst academies now 11 lessons each; first-use tips and Help Centre pages for all newer apps.
- /api/tts: server voice for call clips (Workers AI), only for real clips rebuilt from the seed, quota-counted and cached in R2.

## AI provider order
- Gemini is tried first, then Groq, then Workers AI. Gemini's thinking step is switched off for these short replies (reasoning_effort "none", retried without it if rejected) and it gets a larger token allowance, because thinking tokens count against max_tokens and could leave the reply empty. An empty Gemini reply is reported in the AI connection test.

## AI provider order (update)
- Default order is now Workers AI → Gemini → Groq (wrangler.toml `AI_ORDER`, editable without code changes).
- Workers AI model is now `@cf/google/gemma-4-26b-a4b-it` (free plan; ~3x cheaper per reply than llama-3.1-8b and much stronger). Both reply shapes ({response} and OpenAI-style choices) are handled.

## Sales career (full build)
- p41 Sales world: 12-level ladder, 3 specialisations (New Business, Account Management, Inside Sales), 10 customer personalities, CRM profiles, 8-stage pipeline, choice-based sales calls (needs/budget/decision maker/timing, objections, ethics flags), proposal builder with per-company catalogue, discount authority and manager approval, market conditions, varied customer names.
- Deals verified server-side (`/api/sales/deal`, `sales_deals` table) using shared `AIG.sdeal` maths: VAT, discount authority, quota and accelerated commission. Commission paid on payslip.
- p42 CORP Scenarios: 10 sales events, missions A–E with real-step checks, storylines (rival, biggest deal, lost deal, competition, promotion), Sales Analytics, 9 Sales achievements, Sales recruitment content (preview, guide, onboarding, company and interview questions).
- Tests: t41 14/14, t42 13/13, tsa 14/14, sales_srv 6/6, ach_srv 9/9, e2e 27/27.

## Sales depth (p43)
- Call debriefs after every real call: rule-based "what went well / to work on" (discovery before pitching, full qualification, right product, repeated questions, honest objection handling, ethics, next step, satisfaction change). The AI only words a coaching tip (validated: no numbers or scores); a built-in tip is shown without AI.
- Customer backstories on CRM profiles: built-in background, optionally reworded by AI (rejected if it adds numbers).
- Company sales styles (consultative, high-volume, relationship, premium), payment terms, ethics rules (strict, standard, zero tolerance logs an incident) and director sign-off above a company deal-size threshold, enforced by the shared deal maths on client and server.
- Weekly review Sales scorecard: revenue vs target, conversion, discount discipline, pipeline health, follow-ups, ethical selling, customer satisfaction, with a manager note. Display only; the weekly score is unchanged so server review checks still hold.
- Tests: t43 14/14, t41 14/14, t42 13/13, tsa 14/14, sales_srv 8/8, brain_srv 28/28, adm 14/14, rec_srv 7/7, ach_srv 9/9, e2e 26-27/27 (known flaky phone check).
