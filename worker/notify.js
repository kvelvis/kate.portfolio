/*
  Cloudflare Worker: Telegram messages about who opens the portfolio.
  Replaces public/notify.php, which can't run on GitHub Pages.

  What comes when:
    • every visit → right away, ONE quiet message (where from, country, device…) that keeps
      updating while the visitor is here: time on the site, how far they scrolled, which sections
      they reached, projects opened, links clicked, and "left" when the tab is closed or hidden;
    • a link click (a case page, a site, Behance, Figma, contacts) → also an audible reply to it;
    • once a day at 20:00 KST → a summary: how many, how long and how far on average, from where;
    • on a case page (public/track.js) → one message per project that keeps updating:
      pages seen, time, how far they scrolled, sections reached, what they clicked;
    • ❤️ like → right away;
    • the "채용 문의" form → right away, with sound: company, how to reach them, their message.
  An open portfolio tab sends a "ping" every 30 s (max 10 min) that updates the message: in-app
  browsers often close without a "closed" event, so the time is kept from these.

  Setup (dash.cloudflare.com → Workers & Pages → the worker):
    1. paste this file as the worker code, Deploy;
    2. Settings → Variables and Secrets: secrets TG_TOKEN (bot token) and TG_CHAT (chat id);
    3. Storage & Databases → KV → create a namespace; worker Settings → Bindings → KV namespace,
       variable name STATS  (needed for the daily summary and the case messages;
       without it every visit is sent right away, like before);
    4. Settings → Triggers → Cron Triggers → add  0 11 * * *   (= 20:00 in Korea) for the summary;
    5. the worker's URL is ENDPOINT in src/app/notify.js and in public/track.js.

  Stored in KV for 3 days, only to build the summary: country, city, device, where from (domain),
  time spent and projects opened, under a random visit id. No IP, no cookies.
*/

const ORIGINS = ["https://kvelvis.github.io", "http://localhost:5173"];
const BOTS = /bot|crawl|spider|preview|facebookexternalhit|kakaotalk-scrap|headless|curl|wget|python|lighthouse|pagespeed|scanner/i;
// Networks of data centres and security scanners: people browse from home / mobile providers, robots from these.
// (Akamai, Cloudflare and Fastly are left out on purpose: iCloud Private Relay users come through them.)
const DATACENTER =
  /amazon|aws|google(?! fiber)|microsoft|azure|digitalocean|ovh|hetzner|linode|akamai connected cloud|oracle|alibaba|tencent|huawei cloud|vultr|choopa|contabo|leaseweb|m247|datacamp|cdn77|scaleway|ionos|hostinger|colocrossing|zscaler|palo alto|fortinet|proofpoint|mimecast|barracuda|forcepoint|netskope|censys|shodan|internet measurement|psychz|quadranet|g-?core|stark industries|aeza|bytedance|facebook|meta platforms|linkedin|yandex cloud|selectel|timeweb|kamatera|hostroyale|tzulo|servers\.com/i;

const flag = (cc) => (/^[A-Z]{2}$/.test(cc) ? String.fromCodePoint(...[...cc].map((c) => 127397 + c.charCodeAt(0))) : "");
const countryName = (cc) => {
  try {
    return new Intl.DisplayNames(["ru"], { type: "region" }).of(cc) || cc;
  } catch {
    return cc;
  }
};

// where the visitor came from: the referring domain (sent by the page) or the app the link was opened in
const SOURCES = [
  [/(^|\.)jobkorea\.co\.kr$/, "잡코리아"],
  [/(^|\.)saramin\.co\.kr$/, "사람인"],
  [/(^|\.)wanted\.co\.kr$/, "원티드"],
  [/(^|\.)rememberapp\.co\.kr$/, "리멤버"],
  [/(^|\.)jumpit\.co\.kr$|(^|\.)jumpit\.saramin\.co\.kr$/, "점핏"],
  [/(^|\.)github\.com$/, "GitHub"],
  [/(^|\.)behance\.net$/, "Behance"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "LinkedIn"],
  [/(^|\.)mail\.google\.com$/, "Gmail"],
  [/(^|\.)google\.[a-z.]+$/, "Google"],
  [/(^|\.)mail\.naver\.com$/, "Naver Mail"],
  [/(^|\.)naver\.com$/, "Naver"],
  [/(^|\.)daum\.net$/, "Daum"],
  [/(^|\.)figma\.com$/, "Figma"],
  [/^t\.co$|(^|\.)x\.com$|(^|\.)twitter\.com$/, "X"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)kakao\.com$/, "Kakao"],
];
const APPS = [
  [/KAKAOTALK/i, "KakaoTalk"],
  [/NAVER\(inapp|NaverApp|NAVER\//i, "приложение Naver"],
  [/DaumApps/i, "приложение Daum"],
  [/Instagram/i, "Instagram"],
  [/FBAN|FBAV/i, "Facebook"],
  [/ Line\//i, "LINE"],
  [/LinkedInApp/i, "LinkedIn"],
];
const source = (host, ua) => {
  const h = clean(host, 60).toLowerCase();
  const site = h ? (SOURCES.find(([re]) => re.test(h))?.[1] || "") : "";
  const app = APPS.find(([re]) => re.test(ua))?.[1] || "";
  const parts = [site ? `${site} (${h})` : h, app ? `открыли в ${app}` : ""].filter(Boolean);
  return parts.length ? parts.join(", ") : "не видно (ссылка из PDF, письма или закладки)";
};

const recent = new Map(); // visitor+kind → time
let hour = { key: "", count: 0 };
let hireHour = { key: "", count: 0 }; // the "채용 문의" form: at most 10 an hour

const cors = (origin) => ({
  "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
  "Access-Control-Allow-Methods": "POST",
  "Access-Control-Allow-Headers": "Content-Type",
});

const clean = (v, max = 60) =>
  (typeof v === "string" ? v : "")
    .replace(/[^\p{L}\p{N} \-_.:/·()]/gu, "")
    .trim()
    .slice(0, max);


// ---------- helpers ----------
const KST = 9 * 3600e3;
// a "day" for the summary runs 20:00 → 20:00 KST
const bucket = (ms) => new Date(ms + KST + 4 * 3600e3).toISOString().slice(0, 10);
const kstTime = (ms) =>
  new Intl.DateTimeFormat("ru-RU", { timeZone: "Asia/Seoul", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
    .format(ms)
    .replace(",", "");
const dur = (sec) => {
  const v = Math.max(0, Math.min(Math.round(Number(sec) || 0), 86400));
  const m = Math.floor(v / 60);
  return m ? `${m} мин ${v % 60} с` : `${v} с`;
};
const list = (a, n, max = 40) => (Array.isArray(a) ? a.slice(0, n).map((x) => clean(x, max)).filter(Boolean) : []);
const DEVICE = { phone: "📱 телефон", tablet: "📱 планшет", desktop: "💻 компьютер" };
// short label of where the visitor came from, for the summary
const sourceShort = (host, ua) => {
  const h = clean(host, 60).toLowerCase();
  const site = h ? SOURCES.find(([re]) => re.test(h))?.[1] : "";
  const app = APPS.find(([re]) => re.test(ua))?.[1] || "";
  return site || h || app || "не видно";
};

async function tg(env, method, payload) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TG_CHAT, ...payload }),
    });
    return await r.json();
  } catch {
    return null;
  }
}
const say = (env, text, silent = false) => tg(env, "sendMessage", { text, disable_notification: silent });

// KV: one key per visit, the data in its metadata (≤ 1 KB), kept 3 days
const TTL = 3 * 86400;
async function load(env, key) {
  try {
    return (await env.STATS.getWithMetadata(key)).metadata || null;
  } catch {
    return null;
  }
}
async function save(env, key, rec) {
  let m = rec;
  while (JSON.stringify(m).length > 1000 && m.p?.length) m = { ...m, p: m.p.slice(0, -1) };
  try {
    await env.STATS.put(key, "1", { metadata: m, expirationTtl: TTL });
  } catch {
    /* ignore */
  }
}

// the full card of a visit (sent once, when the visitor clicks a link)
function card(rec, head) {
  return [
    head,
    rec.r ? `Клиент: ${rec.r}${rec.refOld ? " (метка с прошлого раза)" : ""}` : "",
    rec.n > 1 ? `🔁 ${rec.n}-й раз с этого устройства` : rec.n ? "Впервые с этого устройства" : "",
    rec.total ? `Всего открытий по метке «${rec.r}»: ${rec.total}` : "",
    rec.from ? `🧭 Откуда: ${rec.from}` : "",
    rec.where || "",
    [DEVICE[rec.dev] || "", rec.tz || "", rec.lang || ""].filter(Boolean).join(" · "),
    rec.p?.length ? `До этого открыли: ${rec.p.join(" · ")}` : "",
    rec.t ? `${kstTime(rec.t)} (KST)` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

// the visit message, edited as pings / projects / links / close come in
const SECTIONS = { top: "начало", work: "работы", profile: "профиль", about: "обо мне", contact: "контакты" };
const cardText = (rec) =>
  [
    card({ ...rec, p: [] }, `👀 Портфолио открыли${rec.s ? " и перешли по ссылке" : ""}${rec.r ? ` · ${rec.r}` : ""}`),
    rec.gl?.length ? `🔗 Перешли: ${rec.gl.join(" · ")}` : "",
    rec.p?.length ? `📂 Открывали проекты: ${rec.p.join(" · ")}` : "",
    rec.d ? `📜 Долистали до ${rec.d}%${rec.h?.length ? ` · разделы: ${rec.h.map((x) => SECTIONS[x] || x).join(", ")}` : ""}` : "",
    rec.secs ? `⏱ На сайте: ${dur(rec.secs)}${rec.left ? " · 🚪 закрыли или свернули" : " · ещё на сайте"}` : "",
  ]
    .filter(Boolean)
    .join("\n");
async function editCard(env, rec) {
  if (rec.m) await tg(env, "editMessageText", { message_id: rec.m, text: cardText(rec) });
}
// progress fields sent by the page with ping and close
function progress(rec, input) {
  rec.secs = Math.max(rec.secs || 0, Math.min(Number(input.secs) || 0, 86400));
  rec.d = Math.max(rec.d || 0, Math.min(Number(input.depth) || 0, 100));
  for (const t of list(input.sections, 6, 12)) if (!(rec.h || []).includes(t)) rec.h = [...(rec.h || []), t].slice(0, 6);
  for (const t of list(input.projects, 8)) if (!rec.p.includes(t)) rec.p = [...rec.p, t].slice(0, 8);
  for (const t of list(input.gos, 12)) if (!(rec.gl || []).includes(t)) rec.gl = [...(rec.gl || []), t].slice(0, 5);
}

// ---------- the daily summary (cron 0 11 * * * = 20:00 KST) ----------
async function digest(env) {
  if (!env.STATS) return;
  const day = bucket(Date.now() - 10 * 60e3);
  const recs = [];
  let cursor;
  do {
    const page = await env.STATS.list({ prefix: "v:", cursor });
    for (const k of page.keys) if (k.metadata?.b === day) recs.push(k.metadata);
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  const quiet = recs.filter((r) => !r.s);
  const loud = recs.length - quiet.length;
  if (!recs.length) return say(env, "🌙 Итог дня: сегодня портфолио никто не открывал.", true);

  const count = (arr, f) => {
    const m = new Map();
    for (const x of arr) for (const k of [].concat(f(x) || [])) m.set(k, (m.get(k) || 0) + 1);
    return [...m].sort((a, b) => b[1] - a[1]);
  };
  const fmt = (pairs, n = 6) => pairs.slice(0, n).map(([k, v]) => `${k} ${v}`).join(" · ");
  const timed = quiet.filter((r) => r.secs > 0);
  const avg = timed.length ? timed.reduce((a, r) => a + r.secs, 0) / timed.length : 0;
  const short = timed.filter((r) => r.secs < 15).length;
  const scrolled = recs.filter((r) => r.d > 0);
  const avgD = scrolled.length ? Math.round(scrolled.reduce((a, r) => a + r.d, 0) / scrolled.length) : 0;

  const text = [
    `🌙 Итог дня (до 20:00 KST, ${day.slice(8, 10)}.${day.slice(5, 7)})`,
    `Открыли и закрыли без переходов: ${quiet.length}`,
    timed.length ? `В среднем пробыли: ${dur(avg)}${short ? ` (меньше 15 с: ${short})` : ""}` : "",
    scrolled.length ? `📜 В среднем долистали до ${avgD}%` : "",
    quiet.length ? `🧭 Откуда: ${fmt(count(quiet, (r) => r.src || "не видно"))}` : "",
    quiet.length ? `🌍 Страны: ${fmt(count(quiet, (r) => (r.cc ? `${flag(r.cc)} ${countryName(r.cc)}` : "?")))}` : "",
    quiet.length ? `Устройства: ${fmt(count(quiet, (r) => DEVICE[r.dev] || "?"))}` : "",
    count(quiet, (r) => r.p).length ? `📂 Открывали проекты: ${fmt(count(quiet, (r) => r.p), 8)}` : "",
    loud ? `🔗 С переходами по ссылкам: ${loud}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return say(env, text);
}

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(digest(env));
  },

  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const h = cors(origin);
    const done = (status) => new Response(null, { status, headers: h });

    if (req.method === "OPTIONS") return done(204);
    if (req.method !== "POST") return done(405);
    if (!ORIGINS.includes(origin)) return done(403);
    if (!env.TG_TOKEN || !env.TG_CHAT) return done(204);

    const ua = req.headers.get("User-Agent") || "";
    if (!ua || BOTS.test(ua)) return done(204);

    let input;
    try {
      const raw = await req.text();
      if (raw.length > 4096) return done(413);
      input = JSON.parse(raw);
    } catch {
      return done(400);
    }
    if (!input || typeof input !== "object") return done(400);

    // ---- people only ----
    const net = clean(req.cf?.asOrganization || "", 50);
    if (DATACENTER.test(net)) return done(204);
    const type = typeof input.type === "string" ? input.type : "visit";
    if ((type === "visit" || type === "case") && !input.human) return done(204); // no scroll / mouse / touch → robot

    // ---- "still here" from an open portfolio tab: only updates the stored time, never a new message ----
    if (type === "ping") {
      const pvid = /^[a-z0-9]{6,24}$/.test(input.vid || "") ? input.vid : "";
      if (!env.STATS || !pvid) return done(204);
      const rec = await load(env, `v:${pvid}`);
      const secs = Math.max(0, Math.min(Number(input.secs) || 0, 86400));
      if (!rec || (secs <= (rec.secs || 0) && (Number(input.depth) || 0) <= (rec.d || 0))) return done(204);
      progress(rec, input);
      rec.left = 0;
      await save(env, `v:${pvid}`, rec);
      await editCard(env, rec);
      return done(204);
    }

    // ---- rate limits ----
    const now = Date.now();
    const ip = req.headers.get("CF-Connecting-IP") || "";
    const who = `${ip}|${ua}|${type}|${clean(input.title)}|${clean(input.page)}`;
    if (now - (recent.get(who) || 0) < (type === "case" || type === "close" ? 3000 : 20000)) return done(429);
    recent.set(who, now);
    if (recent.size > 500) for (const [k, t] of recent) if (now - t > 20000) recent.delete(k);

    // the hiring form has its own hourly cap, so spam there never silences visit messages
    const hourKey = new Date(now).toISOString().slice(0, 13);
    if (type === "hire") {
      if (hireHour.key !== hourKey) hireHour = { key: hourKey, count: 0 };
      if (++hireHour.count > 10) return done(429);
    } else {
      if (hour.key !== hourKey) hour = { key: hourKey, count: 0 };
      if (++hour.count > 60) return done(429);
    }

    // ---- who is it ----
    const r = clean(input.r, 30);
    const tagShort = r ? ` · ${r}` : "";
    const cc = req.cf?.country || "";
    const city = clean(req.cf?.city || "", 40);
    const where = cc ? `${flag(cc)} ${[city, countryName(cc)].filter(Boolean).join(", ")}${net ? ` · ${net}` : ""}` : "";
    const vid = /^[a-z0-9]{6,24}$/.test(input.vid || "") ? input.vid : "";
    const kv = env.STATS && vid;
    const key = `v:${vid}`;

    // ---- "채용 문의" form: a loud message with the company, how to reach them and their note ----
    // 200 only when Telegram took it, so the form can tell the visitor it was sent
    if (type === "hire") {
      if (clean(input.hp)) return done(204); // the hidden field: only bots fill it
      const text = (v, max) =>
        (typeof v === "string" ? v : "")
          .replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "")
          .replace(/\n{3,}/g, "\n\n")
          .trim()
          .slice(0, max);
      const company = text(input.company, 80);
      const contact = text(input.contact, 120);
      const message = text(input.message, 1500);
      if (!company || !contact) return done(400);
      const rec = kv ? await load(env, key) : null;
      const msg = `💼 Запрос по работе (채용 문의)${tagShort}\n\nКомпания: ${company}\nКак связаться: ${contact}${message ? `\n\n${message}` : ""}${where ? `\n\n${where}` : ""}`;
      const res = await tg(env, "sendMessage", {
        text: msg,
        ...(rec?.m ? { reply_to_message_id: rec.m, allow_sending_without_reply: true } : {}),
      });
      return done(res?.ok ? 200 : 502);
    }

    // ---- a case page: one message per project, edited as the visitor moves on ----
    if (type === "case") {
      const project = clean(input.project, 30) || "?";
      const page = clean(input.page, 40) || "index";
      const pageLine = {
        p: page,
        s: Math.max(0, Math.min(Number(input.secs) || 0, 86400)),
        d: Math.max(0, Math.min(Number(input.depth) || 0, 100)),
        h: list(input.sections, 8, 30),
        c: list(input.clicks, 8, 30),
      };
      const ckey = `c:${vid || ip.replace(/[^0-9a-f]/gi, "").slice(-12)}:${project}`;
      let st = env.STATS ? await load(env, ckey) : null;
      st = st || { pages: [] };
      const i = st.pages.findIndex((x) => x.p === page);
      if (i >= 0) {
        const o = st.pages[i];
        // the page sends running totals, so the longer list is the newer one
        st.pages[i] = { p: page, s: Math.max(o.s, pageLine.s), d: Math.max(o.d, pageLine.d), h: pageLine.h.length >= o.h.length ? pageLine.h : o.h, c: pageLine.c.length >= o.c.length ? pageLine.c : o.c };
      } else st.pages.push(pageLine);
      while (JSON.stringify(st).length > 950 && st.pages.length > 1) st.pages.shift();

      const rec = kv ? await load(env, key) : null;
      const tag = r || rec?.r ? ` · ${r || rec.r}` : "";
      const total = st.pages.reduce((a, x) => a + x.s, 0);
      const text = [
        `📖 Смотрят проект: ${project}${tag}`,
        st.pages.length > 1 ? `Всего: ${dur(total)}, страниц: ${st.pages.length}` : "",
        ...st.pages.map((x) =>
          [
            `• ${x.p} — ${dur(x.s)}, долистали до ${x.d}%`,
            x.h.length ? `   разделы: ${x.h.join(" · ")}` : "",
            x.c.length ? `   нажимали: ${x.c.join(" · ")}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        ),
        // came straight to the case page, not from the portfolio
        rec ? "" : [`🧭 Откуда: ${source(input.from, ua)}`, where, DEVICE[input.device] || ""].filter(Boolean).join("\n"),
      ]
        .filter(Boolean)
        .join("\n");

      if (st.mid) {
        const e = await tg(env, "editMessageText", { message_id: st.mid, text });
        if (!e?.ok && !/not modified/i.test(e?.description || "")) st.mid = 0;
      }
      if (!st.mid) st.mid = (await say(env, text, true))?.result?.message_id || 0;
      if (env.STATS) await save(env, ckey, st);
      return done(204);
    }

    // ---- no KV or an old page without a visit id: send everything right away, like before ----
    if (!kv) {
      const text =
        type === "site"
          ? `🔗 Перешли: ${clean(input.title)}${tagShort}`
          : type === "project"
            ? `📂 Открыли проект: ${clean(input.title)}${tagShort}`
            : type === "close"
              ? `🚪 Портфолио закрыли или свернули${tagShort}\nПробыли: ${dur(input.secs)}`
              : type === "like"
                ? `❤️ Портфолио лайкнули!${where ? `\n${where}` : ""}`
                : card({ r, refOld: !!input.refOld, n: Number(input.n) || 0, from: source(input.from, ua), where, dev: input.device, tz: clean(input.tz, 40), lang: clean(input.lang, 12), t: now }, `👀 Портфолио открыли${tagShort}`);
      await say(env, text, type !== "visit" && type !== "like");
      return done(204);
    }

    let rec = (await load(env, key)) || { b: bucket(now), t: now, s: 0, p: [] };

    if (type === "visit") {
      let total = 0;
      if (r) {
        try {
          total = Number((await env.STATS.get(`visits:${r}`)) || 0) + 1;
          await env.STATS.put(`visits:${r}`, String(total));
        } catch {
          total = 0;
        }
      }
      rec = {
        ...rec,
        r,
        refOld: input.refOld ? 1 : 0,
        n: Math.max(1, Math.min(Number(input.n) || 1, 9999)),
        total,
        from: source(input.from, ua),
        src: sourceShort(input.from, ua),
        where,
        cc,
        dev: clean(input.device, 8),
        tz: clean(input.tz, 40),
        lang: clean(input.lang, 12),
      };
      rec.m = (await say(env, cardText(rec), true))?.result?.message_id || 0;
      await save(env, key, rec);
      return done(204);
    }

    if (type === "like") {
      await say(env, card(rec, `❤️ Портфолио лайкнули!${tagShort}`));
      return done(204);
    }

    if (type === "project") {
      const title = clean(input.title, 40);
      if (title && !rec.p.includes(title)) rec.p = [...rec.p, title].slice(0, 8);
      await save(env, key, rec);
      await editCard(env, rec);
      return done(204);
    }

    if (type === "site") {
      const title = clean(input.title);
      const loudSite = /behance/i.test(title);
      const first = !rec.s;
      rec.s = 1;
      const t40 = clean(title, 40);
      if (t40 && !(rec.gl || []).includes(t40)) rec.gl = [...(rec.gl || []), t40].slice(0, 5);
      if (rec.m) {
        await editCard(env, rec);
        // the first click (and Behance) rings; later clicks are quiet replies to the visit message
        await tg(env, "sendMessage", { text: `${loudSite ? "🅱️" : "🔗"} Перешли: ${title}${tagShort}`, reply_to_message_id: rec.m, allow_sending_without_reply: true, disable_notification: !(first || loudSite) });
      } else rec.m = (await say(env, cardText(rec)))?.result?.message_id || 0; // a visit from before this version
      await save(env, key, rec);
      return done(204);
    }

    if (type === "close") {
      progress(rec, input);
      rec.left = 1;
      await save(env, key, rec);
      await editCard(env, rec);
      return done(204);
    }

    return done(400);
  },
};
