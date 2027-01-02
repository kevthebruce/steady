# Steady

Kev's daily app. This repo is public, so nothing personal lives in it: personal words, scores and health numbers are in a private Supabase project, locked to one account.

- `index.html`: the whole app. Craving button, sign-in, vow, score, worries, goals and charts.
- Learnings: a private record of what Kev learns from books, in the `learnings` table. Each is broken into snippets, and a different one is shown each day near the top. Written snippets go in the `snippets` column as `[{t, q}]`; without them, each sentence is one. Changing a learning clears its written snippets. The `kind` column is no longer used.
- `up/`: the bedtime page, for cravings and for staying up too late. Holding the circle shows reasons to go to bed, a new one every six seconds; letting go unwinds it. The general reasons are in `WHY`. Kev's goal and his learnings about rest come from the account through the phone. The main page shows the long view only, worked out on the phone: sleep on nights he used it against other nights, and the hour he tends to need it. No counts or streaks, at Kev's request. Then stand up, get a glass of water, go to bed. Works offline; the main page copies its log to the account.
- `supabase.js`: supabase-js 2.121.0, unmodified, MIT licence.
- Google link: the app makes a small script that Kev's Google Apps Script runs hourly. It posts sleep, heart rate and steps to `steady_ingest`, with a key that can only add. Entries made in Steady are never overwritten.
- `sleep/`: plays the Hosta sleep recording in the app. Linked at the top of the main page, and can be added to the Home Screen as its own icon. `hosta/hosta-long.mp3` (30 minutes) is `hosta-short.mp3` followed by its own waves, with its closing lines repeated three times.
- `old.html`: the earlier Steady, kept for reminder setup and old entries, which are stored only on the phone.
- `sw.js`, `manifest.webmanifest`: notifications and the Home Screen icon.
- `teachings.json`: the eight-week course (56 days). Day index = days since `startDate` mod 56.
- `send.mjs` and `.github/workflows/remind.yml`: send the two notifications on a schedule.
- Secrets: `VAPID_PRIVATE` (push signing key) and `STEADY_SUBS` (the setup code the app shows after you turn reminders on).
- Test: Actions → Steady reminders → Run workflow, slot `test`.
