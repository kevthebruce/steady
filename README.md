# Steady reminders

A small Home Screen web app that sends Steady's two daily notifications on iPhone:
9:30am, the day's Stoic line, and 7pm, the evening check-in. Tapping either opens
the Steady check-in. No journal entries are stored here.

- `index.html`, `sw.js`, `manifest.webmanifest`: the app, served by GitHub Pages.
- `send.mjs` and `.github/workflows/remind.yml`: send the pushes on a schedule.
- Secret: `VAPID_PRIVATE` (push signing key). `STEADY_SUBS` holds the setup code the app shows after you turn reminders on.
- Test: Actions → Steady reminders → Run workflow, slot `test`.
