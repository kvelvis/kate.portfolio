/*
  Visit notifications to Telegram, through the Cloudflare Worker in worker/notify.js
  (it holds the bot token; GitHub Pages can't run server code).

  - Fires once per visit, only after the page has been visible for a few seconds
    AND the visitor scrolled, moved the mouse, touched or pressed a key, so link previews
    and link-safety scanners (they only load the page) don't count.
  - Client tag: send each company its own link, ?r=a, ?r=b … (?c=a works too).
    The tag is remembered on that device, so a later visit without it still shows "a".
  - The visit message also says where the visitor came from: the referring site's domain
    (GitHub, Behance, 잡코리아 …) or the app the link was opened in (KakaoTalk, Instagram …).
    A link inside a PDF, an e-mail app or a bookmark gives nothing, so client tags stay the sure way.
  - Each visit message says how many times the portfolio was opened on that device
    (and in total for the tag, if the worker has the STATS store, see worker/notify.js).
  - Also reported: opening a project, clicking a site / brand book / prototype / case /
    Figma / contact link ([data-go] attribute), and closing the portfolio (time spent + what was seen).
  - Every visit is one quiet Telegram message that the worker keeps editing while the visitor is
    here: time on the site, how far they scrolled, which sections they reached, projects opened.
    A link click also comes as a short audible reply to it; a summary of the day comes at 20:00 KST.
  - Case pages report what was looked at there through public/track.js.
  - Open the site once with ?me=1 on your own devices to stop notifications from them
    (?me=0 turns them back on).
  - Nothing is stored about the visitor on the server: no IP, no cookies.
*/

const KEY = "notify-off";
const SENT = "notify-sent";
// the worker's address (dash.cloudflare.com → Workers); empty = notifications off
const ENDPOINT = "https://kate-notify.kvelvis74.workers.dev";
const DELAY = 4000;

const store = (s, k, v) => {
  try {
    return v === undefined ? s.getItem(k) : s.setItem(k, v);
  } catch {
    return null;
  }
};

// client tag: from the link, otherwise the one this device came with last time
const q = new URLSearchParams(location.search);
const urlRef = (q.get("r") || q.get("c") || "").trim().slice(0, 30);
if (urlRef) store(localStorage, "notify-ref", urlRef);
const ref = urlRef || store(localStorage, "notify-ref") || "";
const refOld = !urlRef && !!ref;

// the site the visitor came from (only its domain: most sites send nothing more); empty for a
// link opened from a PDF, an e-mail app, a bookmark or typed in by hand
const from = (() => {
  try {
    const h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    return h && h !== location.hostname ? h.slice(0, 60) : "";
  } catch {
    return "";
  }
})();

// a random id for this visit (same tab = same visit), so the worker can tie the events together;
// case pages (public/track.js) read it from localStorage to know the visitor came from here
const vid = (() => {
  let v = store(sessionStorage, "notify-vid");
  if (!/^[a-z0-9]{6,24}$/.test(v || "")) {
    v = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);
    store(sessionStorage, "notify-vid", v);
  }
  return v;
})();
const touch = () => store(localStorage, "notify-vid", JSON.stringify({ id: vid, t: Date.now() }));

// what this visit did: projects opened, links clicked, how far down the page, sections reached
const seen = { projects: [], gos: [], sent: false, depth: 0, sections: [] };
const measure = () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  seen.depth = Math.max(seen.depth, h > 0 ? Math.min(100, Math.round((scrollY / h) * 100)) : 100);
};
// sampled once a second rather than on every scroll event: reading the page height forces a layout,
// and doing that on each scroll frame makes the page's animations (the badge, the sphere) stutter
setInterval(() => { if (document.visibilityState === "visible" && seen.sent) measure(); }, 1000);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (en) => en.forEach((x) => {
      if (!x.isIntersecting || seen.sections.includes(x.target.id)) return;
      seen.sections.push(x.target.id);
      io.unobserve(x.target);
    }),
    { threshold: 0.25 },
  );
  const watch = () => document.querySelectorAll("section[id]").forEach((el) => io.observe(el));
  document.readyState === "complete" ? watch() : addEventListener("load", watch);
}
const progress = () => {
  measure();
  return {
    secs: Math.round((visibleMs + (visibleSince ? performance.now() - visibleSince : 0)) / 1000),
    depth: seen.depth,
    sections: seen.sections.slice(0, 8),
    projects: seen.projects.slice(0, 8),
    gos: seen.gos.slice(0, 12),
  };
};
let visibleMs = 0;
let visibleSince = document.visibilityState === "visible" ? performance.now() : 0;
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") visibleSince = performance.now();
  else if (visibleSince) {
    visibleMs += performance.now() - visibleSince;
    visibleSince = 0;
  }
});

function off() {
  if (!ENDPOINT || import.meta.env.DEV) return true;
  const me = new URLSearchParams(location.search).get("me");
  if (me === "1") store(localStorage, KEY, "1");
  if (me === "0") {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }
  return store(localStorage, KEY) === "1" || navigator.webdriver;
}

function send(data) {
  const body = JSON.stringify({
    ...data,
    vid,
    r: ref,
    refOld,
    lang: navigator.language,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    device: matchMedia("(pointer: coarse)").matches ? (innerWidth < 760 ? "phone" : "tablet") : "desktop",
  });
  touch();
  navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "text/plain" })) ||
    fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => {});
}

// Signs of a person: robots that only load the page (link scanners, previews) never do these.
const HUMAN = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"];

/** Call once at start-up. Sends after the page was visible for DELAY ms AND the visitor did something. */
export function notifyVisit() {
  if (off() || store(sessionStorage, SENT)) return;
  let timer = 0;
  let waited = false; // visible long enough
  let acted = ""; // first human action
  const opts = { passive: true, capture: true };
  const stop = () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", arm);
    HUMAN.forEach((e) => removeEventListener(e, onAct, opts));
  };
  const fire = () => {
    if (!waited || !acted || store(sessionStorage, SENT)) return;
    store(sessionStorage, SENT, "1");
    stop();
    const n = Number(store(localStorage, "notify-visits") || 0) + 1;
    store(localStorage, "notify-visits", String(n));
    seen.sent = true;
    send({ type: "visit", human: acted, n, from });
  };
  // a mouse that never moves (scripted clicks) or a "scroll" on load doesn't count
  function onAct(e) {
    if (e.type === "scroll" && scrollY < 40) return;
    if (e.type === "pointermove" && !(e.movementX || e.movementY)) return;
    acted = e.type;
    HUMAN.forEach((t) => removeEventListener(t, onAct, opts));
    fire();
  }
  function arm() {
    clearTimeout(timer);
    if (document.visibilityState !== "visible") return;
    timer = setTimeout(() => {
      waited = true;
      fire();
    }, DELAY);
  }
  HUMAN.forEach((e) => addEventListener(e, onAct, opts));
  document.addEventListener("visibilitychange", arm);
  arm();
}

const opened = new Set();
/** A project panel was opened (each project once per visit, max 8). */
export function notifyProject(title) {
  if (off() || !title || opened.has(title) || opened.size >= 8) return;
  opened.add(title);
  seen.projects.push(title);
  send({ type: "project", title });
}

const went = new Set();
/** A site / brand book / prototype / Figma / contact link was clicked (each once per visit, max 12). */
export function notifyGo(label) {
  if (off() || !label || went.has(label) || went.size >= 12) return;
  went.add(label);
  seen.gos.push(label);
  send({ type: "site", title: label });
}

// any link with data-go="Проект · сайт" reports itself (left or middle click)
const onGo = (e) => {
  const a = e.target.closest?.("a[data-go]");
  if (a && (e.type === "click" || e.button === 1)) notifyGo(a.dataset.go);
};
addEventListener("click", onGo, true);
addEventListener("auxclick", onGo, true);

// The visitor left: how long they stayed and what they looked at.
// "pagehide" alone is unreliable (a tab left open in the background, a minimised browser, a closed
// laptop lid, iOS swiping the browser away never fire it), so the report also goes out every time
// the tab is hidden. If they come back and leave again, a new report is sent only when something
// changed (20+ seconds more, or new projects / links), so tab switching doesn't spam.
let last = null;
function reportLeave() {
  if (!seen.sent || off()) return;
  const now = progress();
  const n = now.projects.length + now.gos.length + now.sections.length;
  if (last && now.secs - last.secs < 20 && n === last.n && now.depth - last.depth < 10) return;
  last = { secs: now.secs, n, depth: now.depth };
  send({ type: "close", ...now });
}
// While the page is open, a quiet "still here" every 30 s (max 10 min): in-app browsers (Naver,
// KakaoTalk, Instagram) and swiping the app away often kill the page without any "hidden" event,
// so the "closed" report above never goes out. Each ping updates the visit message (time, scroll,
// sections); no new Telegram message is sent for it.
let pings = 0;
const pinger = setInterval(() => {
  if (!seen.sent || off() || document.visibilityState !== "visible") return;
  if (++pings > 20) return clearInterval(pinger);
  send({ type: "ping", ...progress() });
}, 30000);

// registered after the timer listener above, so visibleMs already includes the last stretch
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") reportLeave();
});
addEventListener("pagehide", reportLeave);

/** The like button was pressed. (?me=1 devices stay silent here too.) */
export function notifyLike() {
  if (off()) return;
  send({ type: "like" });
}

/**
  The "채용 문의" form. Unlike the rest it ignores ?me=1 (so it can be tested) and waits for the
  worker's answer: true only when the message reached Telegram.
*/
export async function sendHire({ company, contact, message, hp }) {
  if (!ENDPOINT) return false;
  try {
    const r = await fetch(ENDPOINT, {
      method: "POST",
      body: JSON.stringify({ type: "hire", company, contact, message, hp, vid, r: ref }),
    });
    return r.ok;
  } catch {
    return false;
  }
}
