# Visit notifications

Visits, opened projects, link clicks and likes go to Telegram through a Cloudflare Worker (`notify.js`),
because GitHub Pages can't run server code. Setup steps are at the top of `notify.js`.

The bot token lives only in the worker's secrets (`TG_TOKEN`, `TG_CHAT`); the worker's URL is
`ENDPOINT` in `src/app/notify.js`. Nothing about visitors is stored, and no cookies are used.
