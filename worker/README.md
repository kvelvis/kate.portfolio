# Visit notifications

Visits, opened projects, link clicks, case pages and likes go to Telegram through a Cloudflare Worker
(`notify.js`), because GitHub Pages can't run server code. Setup steps are at the top of `notify.js`.

- A visit is sent right away only when the visitor clicks a link (case, site, Behance, Figma, contacts).
- Visits without a click are summed up once a day at 20:00 KST (cron `0 11 * * *`, needs the STATS KV).
- Case pages load `public/track.js`: one message per project, edited as the visitor reads on.

The bot token lives only in the worker's secrets (`TG_TOKEN`, `TG_CHAT`); the worker's URL is
`ENDPOINT` in `src/app/notify.js`. For the daily summary the worker keeps, for 3 days, a random visit id with country, city, device,
where from (domain), time spent and projects opened. No IP, no cookies.
