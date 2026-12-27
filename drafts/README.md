# Drafts

Work kept out of the site: nothing here is built or deployed (only `public/` and `src/` are).

- `cube-admin/` — the Cube clinic admin (dashboard, booking list, week calendar). To bring it back:
  move it to `public/cases/cubehospital/admin/`, then in `src/data/caseStudies.js` give the `cube` entry
  `links.admin: "/cases/cubehospital/admin/index.html"` (the "관리자 페이지" button in `Work.jsx` shows when it is set).
  Its pages load `../../i18n.js`, so they only work from that folder.
