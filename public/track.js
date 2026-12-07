/*
  What a visitor does on a case page (public/cases/…): time on the page, how far they scrolled,
  which sections they reached, what they clicked. Sent to the same Cloudflare Worker as
  src/app/notify.js; the worker keeps ONE Telegram message per project and edits it as the
  visitor moves between pages.

  - Silent for robots: nothing is sent until the visitor scrolls, moves the mouse, touches or types.
  - Silent on your own devices: open the portfolio once with ?me=1 (same switch as notify.js).
  - Sent when the tab is hidden or the page is left; again only if something changed.
  - Nothing is stored on the visitor's device except what notify.js already keeps.
*/
(() => {
  "use strict";
  const ENDPOINT = "https://kate-notify.kvelvis74.workers.dev";
  const get = (s, k) => { try { return s.getItem(k); } catch { return null; } };
  if (!ENDPOINT || /^(localhost|127\.)/.test(location.hostname) || navigator.webdriver) return;
  if (new URLSearchParams(location.search).get("me") === "1") { try { localStorage.setItem("notify-off", "1"); } catch { /* */ } }
  if (get(localStorage, "notify-off") === "1") return;

  // the visit id from the portfolio tab (if they came from there in the last 3 hours)
  let vid = "";
  try {
    const v = JSON.parse(get(localStorage, "notify-vid") || "null");
    if (v && Date.now() - v.t < 3 * 3600e3) vid = v.id;
  } catch { /* */ }
  if (!vid) {
    vid = get(sessionStorage, "notify-vid") || Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);
    try { sessionStorage.setItem("notify-vid", vid); } catch { /* */ }
  }

  // project = folder under /cases/, page = file name
  const parts = decodeURIComponent(location.pathname).split("/");
  const at = parts.indexOf("cases");
  const project = at >= 0 ? parts[at + 1] : document.title;
  const file = (parts[parts.length - 1] || "index.html").replace(/\.html$/, "");
  const page = parts.length - at > 3 ? `${parts.slice(at + 2, -1).join("/")}/${file}` : file;

  const clip = (s, n = 30) => (s || "").replace(/\s+/g, " ").trim().slice(0, n);
  let human = "";
  let depth = 0;
  const sections = [];
  const clicks = [];
  let shown = 0;
  let since = document.visibilityState === "visible" ? performance.now() : 0;

  const onAct = (e) => { if (e.type !== "scroll" || scrollY > 40) human = human || e.type; };
  ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"].forEach((t) => addEventListener(t, onAct, { passive: true, capture: true }));

  const measure = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    depth = Math.max(depth, h > 0 ? Math.round((scrollY / h) * 100) : 100);
  };
  addEventListener("scroll", measure, { passive: true });

  // sections: the headings that came into view
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (!x.isIntersecting) return;
      const t = clip(x.target.textContent);
      if (t && !sections.includes(t) && sections.length < 8) sections.push(t);
      io.unobserve(x.target);
    }), { threshold: 0.6 });
    const watch = () => document.querySelectorAll("h1, h2").forEach((el) => io.observe(el));
    document.readyState === "loading" ? addEventListener("DOMContentLoaded", watch) : watch();
  }

  // clicks: links and buttons, by their text (photos opened count as "фото")
  addEventListener("click", (e) => {
    const el = e.target.closest?.("a, button, [role=button]");
    if (!el || (el.closest("dialog") && !el.matches(".shot"))) return; // arrows / close of a photo viewer
    let label = el.matches(".shot, [data-i]") || (el.tagName === "BUTTON" && el.querySelector(":scope > img")) ? "фото" : clip(el.getAttribute("aria-label") || el.textContent, 24);
    if (!label && el.href) { try { label = new URL(el.href).hostname; } catch { /* */ } }
    if (!label) return;
    const i = clicks.findIndex((c) => c.l === label);
    i >= 0 ? clicks[i].n++ : clicks.length < 8 && clicks.push({ l: label, n: 1 });
  }, true);

  let last = null;
  function report() {
    if (since) { shown += performance.now() - since; since = 0; }
    measure();
    const secs = Math.round(shown / 1000);
    if (!human || secs < 3) return;
    if (last && secs - last.secs < 5 && depth - last.depth < 10 && sections.length === last.h && clicks.length === last.c) return;
    last = { secs, depth, h: sections.length, c: clicks.length };
    const body = JSON.stringify({
      type: "case", vid, human, project, page, secs, depth, sections,
      clicks: clicks.map((c) => (c.n > 1 ? `${c.l} (${c.n})` : c.l)),
      from: (() => { try { const h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; return h === location.hostname ? "" : h; } catch { return ""; } })(),
      device: matchMedia("(pointer: coarse)").matches ? (innerWidth < 760 ? "phone" : "tablet") : "desktop",
    });
    navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "text/plain" })) ||
      fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => {});
  }
  // also every 30 s while the page is open (max 10 min): in-app browsers and swiping the app away
  // often close the page without a "hidden" event, and then nothing above would be sent
  let ticks = 0;
  const ticker = setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (++ticks > 20) return clearInterval(ticker);
    report();
    since = performance.now();
  }, 30000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") report();
    else since = performance.now();
  });
  addEventListener("pagehide", report);
})();
