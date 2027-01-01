# Steady

Kev's daily app. This repo is public, so nothing personal lives in it: personal words, scores and health numbers are in a private Supabase project, locked to one account.

- `index.html`: the whole app. Craving button, sign-in, vow, score, worries, goals and charts.
- Learnings: short notes from a book, in the private `learnings` table. Each has a kind: `mini` (kept for choosing mini goals), `line` (joins the daily rotation), `craving` (shown in `up/`) or `worry` (shown after working through a worry).
- `up/`: the craving page. Hold the circle, stand up, get a glass of water. Works offline; the main page copies its log to the account.
- `supabase.js`: supabase-js 2.121.0, unmodified, MIT licence.
- Google link: the app makes a small script that Kev's Google Apps Script runs hourly. It posts sleep, heart rate and steps to `steady_ingest`, with a key that can only add. Entries made in Steady are never overwritten.
- `old.html`: the earlier Steady, kept for the sleep recording, reminder setup and old entries, which are stored only on the phone.
- `sw.js`, `manifest.webmanifest`: notifications and the Home Screen icon.
- `teachings.json`: the eight-week course (56 days). Day index = days since `startDate` mod 56.
- `send.mjs` and `.github/workflows/remind.yml`: send the two notifications on a schedule.
- Secrets: `VAPID_PRIVATE` (push signing key) and `STEADY_SUBS` (the setup code the app shows after you turn reminders on).
- Test: Actions → Steady reminders → Run workflow, slot `test`.
