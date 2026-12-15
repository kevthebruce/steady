# Steady

A Home Screen web app for a calmer mind, built around two short check-ins a day.

- **9:30am**: today's teaching (a Stoic passage and an evidence-based anxiety practice), your worries written down as predictions, and one intention.
- **7pm**: did the worries happen? How did the intention go? Then put the day down.
- **Patterns**: how many worries actually happened, by topic, and how you coped when they did.

Entries are stored only on the phone (localStorage), with a backup-to-file option. Nothing personal lives in this repo.

- `index.html`, `sw.js`, `manifest.webmanifest`: the app, served by GitHub Pages.
- `teachings.json`: the eight-week course (56 days). Day index = days since `startDate` mod 56.
- `send.mjs` and `.github/workflows/remind.yml`: send the two notifications on a schedule.
- Secrets: `VAPID_PRIVATE` (push signing key) and `STEADY_SUBS` (the setup code the app shows after you turn reminders on).
- Test: Actions → Steady reminders → Run workflow, slot `test`.
