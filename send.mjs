// Sends Steady's reminders. Run by .github/workflows/remind.yml.
// SLOT=am|pm|test. Scheduled runs only send inside a window around 9:30am / 7pm London time,
// so the two cron lines per slot (GMT and BST) never both fire.
import * as webpush from 'web-push';
import { readFileSync } from 'node:fs';

const APP = 'https://kevthebruce.github.io/steady/';
const { VAPID_PUBLIC, VAPID_PRIVATE, STEADY_SUBS, SLOT = 'test', SCHEDULED = '' } = process.env;
if (!VAPID_PUBLIC || !VAPID_PRIVATE) throw new Error('VAPID keys missing');

const london = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  .formatToParts(new Date()).reduce((o, p) => (o[p.type] = p.value, o), {});
const mins = +london.hour * 60 + +london.minute;
const WINDOWS = { am: [9 * 60 + 15, 10 * 60 + 15], pm: [18 * 60 + 45, 19 * 60 + 45] };
if (SCHEDULED && WINDOWS[SLOT]) {
  const [a, b] = WINDOWS[SLOT];
  if (mins < a || mins >= b) { console.log(`London ${london.hour}:${london.minute}: not the ${SLOT} slot today, skipping.`); process.exit(0); }
}

// Today's teaching: the same day the app shows. Day index = days since startDate (London date) mod 56.
const C = JSON.parse(readFileSync(new URL('./teachings.json', import.meta.url)));
const dayUTC = (y, m, d) => Date.UTC(y, m - 1, d);
const [sy, sm, sd] = C.startDate.split('-').map(Number);
const n = Math.round((dayUTC(+london.year, +london.month, +london.day) - dayUTC(sy, sm, sd)) / 864e5);
const t = C.days[((n % 56) + 56) % 56];

const msg = SLOT === 'pm'
  ? { title: 'Steady: evening', body: 'How was today? One score, one question, then the day is done.', url: APP + '?t=pm', tag: 'steady-pm' }
  : { title: SLOT === 'test' ? `Steady (test): ${t.title}` : `Steady: ${t.title}`, body: `${t.text} (${t.source.split(',')[0]})`, url: APP + '?t=am', tag: 'steady-am' };

// subs.txt holds the setup code(s) from the app. They're safe in public: nobody can push to them without VAPID_PRIVATE.
let fileSubs = '';
try { fileSubs = readFileSync(new URL('./subs.txt', import.meta.url), 'utf8').replace(/#.*$/gm, ''); } catch (_) {}
const subs = String((STEADY_SUBS || '') + ' ' + fileSubs).split(/\s+/).filter(Boolean).map(s => JSON.parse(Buffer.from(s.replace(/^STEADY:/, ''), 'base64').toString()));
if (!subs.length) { console.log('No subscriptions yet. Nothing to send.'); process.exit(0); }

webpush.setVapidDetails('https://github.com/kevthebruce/steady', VAPID_PUBLIC, VAPID_PRIVATE);
let failed = 0;
for (const s of subs) {
  try { const r = await webpush.sendNotification(s, JSON.stringify(msg), { TTL: 3 * 3600, urgency: 'high' }); console.log('Sent', r.statusCode); }
  catch (e) { failed++; console.error('Failed', e.statusCode, e.body || e.message, e.statusCode === 410 || e.statusCode === 404 ? '(subscription expired: turn reminders on again in Steady and send the new code)' : ''); }
}
if (failed) process.exit(1);
