# Steady

The Home Screen icon and reminders for Steady. The app itself is a private page in Kev's own Google account, so nothing personal lives in this repo.

- `index.html`: opens the private page. Its address is pasted in once and kept only on the phone.
- `old.html`: the earlier Steady, kept for the sleep recording, reminder setup and old entries, which are stored only on the phone (localStorage).
- `sw.js`, `manifest.webmanifest`: notifications and the Home Screen icon.
- `teachings.json`: the eight-week course (56 days). Day index = days since `startDate` mod 56.
- `send.mjs` and `.github/workflows/remind.yml`: send the two notifications on a schedule.
- Secrets: `VAPID_PRIVATE` (push signing key) and `STEADY_SUBS` (the setup code the app shows after you turn reminders on).
- Test: Actions → Steady reminders → Run workflow, slot `test`.
