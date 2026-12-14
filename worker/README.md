# Visit notifications

Visits, opened projects, link clicks, case pages and likes go to Telegram through a Cloudflare Worker
(`notify.js`), because GitHub Pages can't run server code. Setup steps are at the top of `notify.js`.

- Every visit is one quiet message right away, edited while the visitor is on the site: time, how far
  they scrolled, sections reached, projects opened, links clicked, and whether they left (needs the STATS KV).
- A link click (case, site, Behance, Figma, contacts) also comes as an audible reply to that message.
- Once a day at 20:00 KST a summary (cron `0 11 * * *`, needs the STATS KV).
- The "채용 문의" form in the Contact section sends company, contact and message right away, with sound.
- Case pages load `public/track.js`: one message per project, edited as the visitor reads on.

The bot token lives only in the worker's secrets (`TG_TOKEN`, `TG_CHAT`); the worker's URL is
`ENDPOINT` in `src/app/notify.js`. For the daily summary the worker keeps, for 3 days, a random visit id with country, city, device,
where from (domain), time spent and projects opened. No IP, no cookies.
