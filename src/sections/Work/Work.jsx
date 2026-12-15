import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { SphereGallery } from "../../webgl/sphere";
import { work } from "../../data/work";
import { caseStudies } from "../../data/caseStudies";
import { useLang } from "../../app/I18n";
import { useInView } from "../../hooks/useInView";
import { notifyProject } from "../../app/notify";
import BehanceIcon from "../../components/BehanceIcon";
import "./Work.css";

// project sites open in the device viewer (public/preview.html)
// Figma prototype → embeddable URL (embed.figma.com, minimal UI)
const embedUrl = (url) => {
  const u = new URL(url.replace("www.figma.com", "embed.figma.com"));
  u.searchParams.set("embed-host", "kate-portfolio");
  u.searchParams.set("hide-ui", "1");
  u.searchParams.set("hotspot-hints", "0");
  u.searchParams.set("scaling", "contain"); // whole screen fits, no panning
  u.searchParams.set("content-scaling", "fixed");
  return u.href;
};
const protoLabel = { ko: "프로토타입", en: "Prototype", ru: "Прототип" };

// before / after page, opened in the visitor's language
const compareUrl = (path, lang) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}?lang=${lang}`;
const COMPARE = { ko: "전후 비교", en: "Before / after", ru: "Было → стало" };

// the project's own page, shown live (scroll and click) next to the panel on wide screens:
// the site (work.js → href), else links.livePage, else an HTML case page; Figma keeps the still image
const BASE = import.meta.env.BASE_URL;
const liveUrl = (item) => {
  if (!item) return null;
  if (item.href) return BASE + item.href.replace(/^\//, "");
  const links = caseStudies[item.caseStudy]?.links;
  if (links?.livePage) return BASE + links.livePage.replace(/^\//, ""); // e.g. a PDF shown as a page of slides
  const page = links?.casePage;
  return page && /\.html$/.test(page) ? BASE + page.replace(/^\//, "") : null;
};
const wideScreen = () => typeof matchMedia === "function" && matchMedia("(min-width: 901px)").matches;

const previewUrl = (href, lang) => (href ? `${import.meta.env.BASE_URL}preview.html?url=${encodeURIComponent(href)}&lang=${lang}` : undefined);

// font specimens in a project story need that project's fonts — load each stylesheet once
const loadedCss = new Set();
const loadCss = (href) => {
  if (loadedCss.has(href)) return;
  loadedCss.add(href);
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  document.head.appendChild(l);
};

// project titles may differ by language (ru uses the English names); alerts always get the Korean one
const titleKo = (item) => (typeof item.title === "string" ? item.title : item.title.ko);
// label for the Telegram "went to …" message (app/notify.js listens for clicks on [data-go])
const go = (item, what) => (item ? { "data-go": `${titleKo(item)} · ${what}` } : {});


// "프로젝트 6개" / "6 projects": the number follows data/work.js
const ruProjects = (n) => (n % 10 === 1 && n % 100 !== 11 ? "проект" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "проекта" : "проектов");
const countTitle = (n) => ({
  ko: `프로젝트 ${n}개`,
  en: `${n} project${n === 1 ? "" : "s"}`,
  ru: `${n} ${ruProjects(n)}`,
});

/** Project sphere. Plays its intro the first time it scrolls into view. */
export default function Work() {
  const { t, lang } = useLang();
  const root = useRef(null);
  const host = useRef(null);
  const sphere = useRef(null);
  const tRef = useRef(t);
  tRef.current = t;
  const r = {
    wordmark: useRef(null),
    sideL: useRef(null),
    sideR: useRef(null),
    counterInner: useRef(null),
    counterNum: useRef(null),
    captionInner: useRef(null),
    captionTitle: useRef(null),
    captionCat: useRef(null),
    cursor: useRef(null),
    overview: useRef(null),
    go: useRef(null),
    phone: useRef(null),
    site: useRef(null),
    flagTags: useRef({}), // id → sphere tag element
  };
  const [zoomed, setZoomed] = useState(null);
  const xHint = useRef(null);
  const panelTitle = useRef(null);
  const lastTrigger = useRef(null);
  const unlock = useRef(null);
  const soon = useInView(root, "150% 0px"); // build + preload stills a screen and a half early
  const near = useInView(root, "300px 0px");
  const seen = useInView(root, "0px 0px -35% 0px");

  const cs = zoomed?.caseStudy && caseStudies[zoomed.caseStudy];
  // live page next to the panel: wide screens only, and not for the phone prototype
  const live = zoomed && !zoomed.phone && wideScreen() ? liveUrl(zoomed) : null;
  // "scroll and click" hint over the live page: shown each time a project opens, gone once the
  // pointer enters the window; the page also scrolls a little down and back once, to show it moves
  const [hint, setHint] = useState(true);
  const hintOn = useRef(true);
  const liveFrame = useRef(null);
  useEffect(() => {
    hintOn.current = true;
    setHint(true);
  }, [live]);
  const hideHint = () => {
    hintOn.current = false;
    setHint(false);
  };
  // once per opening, ~1.6 s in, as soon as the page can scroll (heavy pages finish loading much later)
  const nudged = useRef(false);
  const nudge = () => {
    if (nudged.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = liveFrame.current?.contentWindow;
    let ready = false;
    try {
      ready = !!w && w.document.readyState !== "loading" && w.document.documentElement.scrollHeight > w.innerHeight + 200;
    } catch {
      return; /* another origin: no nudge */
    }
    if (!ready || !hintOn.current) return;
    nudged.current = true;
    // drawn frame by frame: the browser's smooth scroll is unreliable inside a frame
    const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
    const glide = (from, to, ms, then) => {
      const t0 = performance.now();
      const step = (now) => {
        if (!hintOn.current) return; // the visitor took over
        const k = Math.min(1, (now - t0) / ms);
        w.scrollTo(0, from + (to - from) * ease(k));
        if (k < 1) requestAnimationFrame(step);
        else then?.();
      };
      requestAnimationFrame(step);
    };
    glide(0, 180, 700, () => setTimeout(() => glide(180, 0, 700), 350));
  };
  useEffect(() => {
    nudged.current = false;
    if (!live) return;
    // try at 1.6 s, then every half second until the page is ready (onLoad also tries)
    const ids = [1600, 2100, 2600, 3100, 3600, 4600].map((ms) => setTimeout(nudge, ms));
    return () => ids.forEach(clearTimeout);
  }, [live]);
  const flagged = work.filter((w) => w.flag);
  const flagCls = (item) => `work-flag${item.flagTone ? ` work-flag--${item.flagTone}` : ""}`;
  useEffect(() => cs?.fontCss?.forEach(loadCss), [cs]);

  // keyboard / screen reader: focus moves into the panel when a project opens, and back when it closes
  useEffect(() => {
    if (zoomed) {
      const id = setTimeout(() => panelTitle.current?.focus({ preventScroll: true }), 450);
      return () => clearTimeout(id);
    }
    // opened from the project list: go back to that row, so the next project is one click away
    const row = lastTrigger.current?.closest?.(".work-list__row");
    if (row) row.scrollIntoView({ block: "center", behavior: "instant" });
    lastTrigger.current?.focus({ preventScroll: true });
    lastTrigger.current = null;
  }, [zoomed]);

  useEffect(() => notifyProject(zoomed && titleKo(zoomed)), [zoomed]);

  // An open project holds the page: no scrolling away until it is closed (people lost the
  // sphere by scrolling past it). The section is snapped fully into view first; the panel
  // text and dialogs still scroll; a try to scroll elsewhere points at the close button.
  const isZoomed = !!zoomed;
  useEffect(() => {
    if (!isZoomed || !root.current) return;
    const sec = root.current;
    const top = sec.getBoundingClientRect().top;
    if (Math.abs(top) > 1) scrollTo({ top: scrollY + top, behavior: "instant" });
    const html = document.documentElement;
    const hint = xHint.current;
    html.classList.add("is-work-locked");
    let hideT = 0;
    const nudge = () => {
      const x = sec.querySelector(".work__x");
      if (x) gsap.fromTo(x, { scale: 1 }, { scale: 1.18, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out", overwrite: true });
      const h = hint;
      if (!h) return;
      gsap.to(h, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out", overwrite: true });
      clearTimeout(hideT);
      hideT = setTimeout(() => gsap.to(h, { autoAlpha: 0, y: -6, duration: 0.3, overwrite: true }), 2200);
    };
    const inside = (t) => t instanceof Element && t.closest(".overview__in, dialog");
    const onWheel = (e) => {
      if (inside(e.target)) return;
      e.preventDefault();
      if (Math.abs(e.deltaY) > 4) nudge();
    };
    let ty = 0;
    const onTouchStart = (e) => (ty = e.touches[0]?.clientY ?? 0);
    const onTouchMove = (e) => {
      if (inside(e.target)) return;
      e.preventDefault();
      if (Math.abs((e.touches[0]?.clientY ?? 0) - ty) > 24) nudge();
    };
    const KEYS = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"]);
    const onKey = (e) => {
      if (!KEYS.has(e.key) || inside(e.target) || e.target.closest?.("input, textarea, select, button, a")) return;
      e.preventDefault();
      nudge();
    };
    const opt = { passive: false };
    addEventListener("wheel", onWheel, opt);
    addEventListener("touchstart", onTouchStart, { passive: true });
    addEventListener("touchmove", onTouchMove, opt);
    addEventListener("keydown", onKey);
    return () => {
      html.classList.remove("is-work-locked");
      clearTimeout(hideT);
      if (hint) gsap.set(hint, { autoAlpha: 0 });
      removeEventListener("wheel", onWheel, opt);
      removeEventListener("touchstart", onTouchStart);
      removeEventListener("touchmove", onTouchMove, opt);
      removeEventListener("keydown", onKey);
    };
  }, [isZoomed]);

  const openFromList = (i, e) => {
    lastTrigger.current = e.currentTarget;
    root.current.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    sphere.current?.open(i);
  };
  // list hover preview
  const peek = useRef(null);
  const peekImg = useRef(null);
  const peekVid = useRef(null);
  const peekPos = useRef(null);
  const movePeek = (e) => peekPos.current?.(e.clientX, e.clientY);
  const showPeek = (item, e) => {
    const el = peek.current;
    const src = item.gif || item.image;
    if (!el || !src) return;
    if (!peekPos.current) {
      const qx = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const qy = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      peekPos.current = (x, y) => (qx(x + 24), qy(y - 90));
      gsap.set(el, { x: e.clientX + 24, y: e.clientY - 90 });
    }
    // GIF / still → <img>, MP4 → <video>
    const vid = /\.(mp4|webm|mov)(\?|#|$)/i.test(src);
    const on = vid ? peekVid.current : peekImg.current;
    const offEl = vid ? peekImg.current : peekVid.current;
    offEl.hidden = true;
    offEl.tagName === "VIDEO" && offEl.pause();
    on.hidden = false;
    if (on.getAttribute("src") !== src) on.src = src;
    if (vid) on.play().catch(() => {});
    movePeek(e);
    gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
  };
  const hidePeek = () => peek.current && gsap.to(peek.current, { autoAlpha: 0, scale: 0.92, duration: 0.25, ease: "power2.in", overwrite: "auto" });

  const labels = { overview: t({ ko: "자세히", en: "Overview", ru: "Подробнее" }), close: t({ ko: "닫기", en: "Close", ru: "Закрыть" }) };

  // built the first time the section comes close
  useEffect(() => {
    if (!(soon || near) || sphere.current) return;
    sphere.current = new SphereGallery({
      host: host.current,
      items: work.slice(0, 20),
      ui: {
        wordmark: r.wordmark.current,
        sides: [r.sideL.current, r.sideR.current],
        counterInner: r.counterInner.current,
        counterNum: r.counterNum.current,
        captionInner: r.captionInner.current,
        cursor: r.cursor.current,
        overview: r.overview.current,
        go: r.go.current,
        phone: r.phone.current,
        site: r.site.current,
        isLive: (item) => !item?.phone && !!liveUrl(item) && wideScreen(),
        flagTags: r.flagTags.current,
        setCaption: (item) => {
          r.captionTitle.current.textContent = tRef.current(item.title);
          // just the category: the flag shows on the card itself, and every project is from 2026
          r.captionCat.current.textContent = tRef.current(item.category);
        },
      },
      onZoom: setZoomed,
    });
    sphere.current.onIntroDone = () => unlock.current?.();
    sphere.current.setLang(labels);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soon, near]);

  useEffect(() => () => {
    unlock.current?.();
    sphere.current?.destroy();
  }, []);

  useEffect(() => {
    const s = sphere.current;
    if (!s) return;
    if (near) s.start();
    else {
      s.collapse();
      s.stop();
    }
  }, [near]);

  useEffect(() => {
    const s = sphere.current;
    if (!seen || !s || s.played) return;
    s.play();
  }, [seen, near]);

  useEffect(() => {
    sphere.current?.setLang(labels);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <>
    <section ref={root} id="work" className={`work${zoomed ? " is-zoomed" : ""}`} aria-labelledby="work-title">
      <div className="work__head container">
        <h2 id="work-title">{t(countTitle(work.length))}</h2>
      </div>

      <div ref={host} className="gl work__gl" />

      <p ref={r.wordmark} className="work__mark" aria-hidden="true">
        work<span>.</span>
      </p>
      <p className="work__side work__side--l" aria-hidden="true">
        <span ref={r.sideL}>{t({ ko: "웹 · 브랜드", en: "Web, brand & interactive", ru: "Веб, бренд и интерактив" })}</span>
      </p>
      <p className="work__side work__side--r" aria-hidden="true">
        <span ref={r.sideR}>{t({ ko: "드래그로 돌리고, 클릭해서 열기", en: "Drag to spin, click to open", ru: "Покрутите сферу и выберите проект" })}</span>
      </p>

      <div className="work__counter" aria-hidden="true">
        <span ref={r.counterInner}>
          <span ref={r.counterNum}>001</span>
        </span>
      </div>

      <div className="work__caption" aria-hidden="true">
        <span ref={r.captionInner} className="work__caption-inner">
          <b ref={r.captionTitle} />
          <i ref={r.captionCat} />
        </span>
      </div>

   

      <div ref={r.cursor} className="cursor-label" aria-hidden="true" />

      {/* project tags that follow the flagged cards on the sphere (sphere.js) */}
      {flagged.map((f) => (
        <div key={f.id} ref={(el) => { r.flagTags.current[f.id] = el; }} className={`${flagCls(f)} work-flag--sphere`} aria-hidden="true">
          {t(f.flag)}
        </div>
      ))}

      {/* iPhone with the live prototype, placed over the zoomed media by sphere.js (wide screens) */}
      <div ref={r.phone} className="work__phone" hidden={!(zoomed?.phone && cs?.links?.prototype)}>
        {zoomed?.phone && cs?.links?.prototype && (
          <div className="work__phone-screen">
            <iframe src={embedUrl(cs.links.prototype)} title={`${t(zoomed.title)} — ${t(protoLabel)}`} allowFullScreen />
            <span className="work__phone-island" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* the project's live page, placed over the zoomed media by sphere.js (wide screens) */}
      <div ref={r.site} className="work__site" hidden={!live} onPointerEnter={hideHint}>
        {live && (
          <>
            <div className="work__site-bar" aria-hidden="true">
              <span className="work__site-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="work__site-addr">{t(zoomed.title)}</span>
              <span className="work__site-live">LIVE</span>
            </div>
            <div className="work__site-view" style={zoomed?.image ? { backgroundImage: `url("${zoomed.image}")` } : undefined}>
              <iframe
                ref={liveFrame}
                key={live}
                src={live}
                onLoad={nudge}
                title={`${t(zoomed.title)} — ${t({ ko: "사이트 미리보기", en: "Live preview", ru: "Живой просмотр" })}`}
              />
              <p className={`work__site-hint${hint ? "" : " is-gone"}`} aria-hidden="true">
                <svg viewBox="0 0 16 24">
                  <rect x="1" y="1" width="14" height="22" rx="7" />
                  <path className="work__site-wheel" d="M8 6v4" />
                </svg>
                {t({ ko: "스크롤하고 클릭해 보세요", en: "Scroll and click around", ru: "Листайте и нажимайте" })}
              </p>
            </div>
          </>
        )}
      </div>

      {/* floating buttons under the zoomed media (sphere.js moves the wrapper) */}
      <div ref={r.go} className="work__gos" hidden={!zoomed?.href && !cs?.links?.prototype && !cs?.links?.casePage}>
        {cs?.links?.compare && (
          <a {...go(zoomed, "было → стало")} className="work__go work__go--ghost" href={compareUrl(cs.links.compare, lang)} target="_blank" rel="noopener noreferrer">
            {t(COMPARE)} <span aria-hidden="true">↔</span>
          </a>
        )}
        {cs?.links?.casePage && (
          <a {...go(zoomed, "кейс")} className={`work__go${zoomed?.href || cs?.links?.prototype ? " work__go--ghost" : ""}`} href={`${import.meta.env.BASE_URL}${cs.links.casePage.replace(/^\//, "")}`} target="_blank" rel="noopener noreferrer">
            {t(cs.links.casePageLabel || { ko: "케이스 스터디", en: "Case study", ru: "Кейс" })} <span aria-hidden="true">↗</span>
          </a>
        )}
        {cs?.links?.casePage && cs?.links?.figma && (
          <a {...go(zoomed, "Figma")} className="work__go work__go--ghost" href={cs.links.figma} target="_blank" rel="noopener noreferrer">
            Figma <span aria-hidden="true">↗</span>
          </a>
        )}
        {cs?.links?.brandbook && (
          <a {...go(zoomed, "брендбук")} className="work__go work__go--ghost" href={`${import.meta.env.BASE_URL}${cs.links.brandbook.replace(/^\//, "")}`} target="_blank" rel="noopener noreferrer">
            {t({ ko: "브랜드북", en: "Brand book", ru: "Брендбук" })} <span aria-hidden="true">↗</span>
          </a>
        )}
        {(zoomed?.href || cs?.links?.prototype) && (
        <a
          {...go(zoomed, zoomed?.href ? "сайт" : "прототип")}
          className="work__go"
          href={zoomed?.href ? previewUrl(zoomed.href, lang) : cs?.links?.prototype}
          target="_blank"
          rel="noopener noreferrer"
        >
          {zoomed?.href
            ? t({ ko: "사이트 바로가기", en: "Visit the site", ru: "Открыть сайт" })
            : t({ ko: "프로토타입 열기", en: "Open the prototype", ru: "Открыть прототип" })}{" "}
          <span aria-hidden="true">↗</span>
        </a>
        )}
      </div>

      {/* close button in the top-right corner */}
      <p ref={xHint} className="work__x-hint" hidden={!zoomed} aria-hidden="true">
        {t({ ko: "프로젝트를 닫으면 다시 스크롤할 수 있어요", en: "Close the project to keep scrolling", ru: "Закройте проект, чтобы листать дальше" })}
      </p>
      <button type="button" className="work__x" hidden={!zoomed} aria-label={labels.close} onClick={() => sphere.current.collapse()}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
        </svg>
      </button>

      <div ref={r.overview} className={`overview${live ? " overview--live" : ""}`} role="dialog" aria-label={zoomed ? t(zoomed.title) : undefined} hidden={!zoomed}>
        {zoomed && (
          <div className={`overview__in${cs?.story?.length ? " has-story" : ""}`}>
            <div className="overview__head">
              <h3 ref={panelTitle} tabIndex={-1} className="overview__title">
                {t(zoomed.title)}
              </h3>
              {zoomed.flag && (
                <p className={`${flagCls(zoomed)} work-flag--panel`}>
                  {t(zoomed.flag)}
                </p>
              )}
            </div>
            {zoomed.desc && <p className="overview__desc">{t(zoomed.desc)}</p>}
            <div className="overview__body" tabIndex={cs?.story?.length ? 0 : undefined}>
              {cs && (cs.period || cs.role || cs.tools?.length > 0 || cs.credits?.length > 0 || cs.lighthouse) && (
                <dl className="overview__facts">
                  {cs.period && (
                    <div>
                      <dt>{t({ ko: "기간", en: "When", ru: "Когда" })}</dt>
                      <dd>{t(cs.period)}</dd>
                    </div>
                  )}
                  {cs.role && (
                    <div>
                      <dt>{t({ ko: "역할", en: "Role", ru: "Роль" })}</dt>
                      <dd>{t(cs.role)}</dd>
                    </div>
                  )}
                  {cs.tools?.length > 0 && (
                    <div>
                      <dt>{t({ ko: "도구", en: "Tools", ru: "Инструменты" })}</dt>
                      <dd>{cs.tools.map(t).join(" · ")}</dd>
                    </div>
                  )}
                  {cs.lighthouse && (
                    <div>
                      <dt>{t({ ko: "검수", en: "Checks" })}</dt>
                      <dd>
                        {t({
                          ko: `Lighthouse (PC) 성능 ${cs.lighthouse} · 접근성 100 · SEO 100 · HTML 오류 없음`,
                          en: `Lighthouse (desktop): performance ${cs.lighthouse}, accessibility 100, SEO 100 · HTML with no errors`,
                        })}
                      </dd>
                    </div>
                  )}
                  {cs.credits?.map((c) => (
                    <div key={t(c.label)}>
                      <dt>{t(c.label)}</dt>
                      <dd>
                        {c.href ? (
                          <a href={c.href} target="_blank" rel="noopener noreferrer" className="overview__credit">
                            {c.value} ↗
                          </a>
                        ) : (
                          c.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {cs?.story?.map((sec) => (
                <section key={t(sec.title)} className="overview__sec">
                  <h4>{t(sec.title)}</h4>
                  {sec.text && <p>{t(sec.text)}</p>}
                  {sec.colors && (
                    <ul className="overview__swatches">
                      {sec.colors.map((c) => (
                        <li key={c.hex} className={c.main ? "is-main" : ""}>
                          <i style={{ background: c.bg || c.hex }} aria-hidden="true" />
                          <b>{t(c.name)}</b>
                          <code>{c.code || c.hex.toUpperCase()}</code>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.fonts && (
                    <ul className="overview__fonts">
                      {sec.fonts.map((f) => (
                        <li key={f.name}>
                          <span className="overview__specimen" style={{ fontFamily: f.family, fontWeight: f.weight, fontStyle: f.italic ? "italic" : undefined }}>
                            {f.sample}
                          </span>
                          <span className="overview__font-meta">
                            <b>{f.name}</b> · {t(f.role)}
                            {f.note && <em>{t(f.note)}</em>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.tags && (
                    <ul className="overview__tags">
                      {sec.tags.map((tag) => (
                        <li key={t(tag)}>{t(tag)}</li>
                      ))}
                    </ul>
                  )}
                  {sec.items && (
                    <ul>
                      {sec.items.map((it) => (
                        <li key={t(it.text)}>
                          {it.term && <b>{t(it.term)}</b>}
                          {t(it.text)}
                          {it.why && (
                            <span className="overview__why">
                              <i>{t({ ko: "왜", en: "Why", ru: "Почему" })}</i>
                              {t(it.why)}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
            <div className="overview__actions">
              {cs?.links?.compare && (
                <a {...go(zoomed, "было → стало")} className="pill-btn pill-btn--light overview__go overview__go--inline" href={compareUrl(cs.links.compare, lang)} target="_blank" rel="noopener noreferrer">
                  {t(COMPARE)} <span aria-hidden="true">↔</span>
                </a>
              )}
              {zoomed.href && (
                <a {...go(zoomed, "сайт")} className="pill-btn pill-btn--light overview__go overview__go--inline" href={previewUrl(zoomed.href, lang)} target="_blank" rel="noopener noreferrer">
                  {t({ ko: "사이트 바로가기", en: "Visit the site", ru: "Открыть сайт" })} <span aria-hidden="true">↗</span>
                </a>
              )}
              {cs?.links?.brandbook && (
                <a {...go(zoomed, "брендбук")} className="pill-btn pill-btn--light overview__go overview__go--inline" href={`${import.meta.env.BASE_URL}${cs.links.brandbook.replace(/^\//, "")}`} target="_blank" rel="noopener noreferrer">
                  {t({ ko: "브랜드북", en: "Brand book", ru: "Брендбук" })} <span aria-hidden="true">↗</span>
                </a>
              )}
              {cs?.links?.casePage && (
                <a {...go(zoomed, "кейс")} className="pill-btn pill-btn--light overview__go overview__go--inline" href={`${import.meta.env.BASE_URL}${cs.links.casePage.replace(/^\//, "")}`} target="_blank" rel="noopener noreferrer">
                  {t(cs.links.casePageLabel || { ko: "케이스 스터디", en: "Case study", ru: "Кейс" })} <span aria-hidden="true">↗</span>
                </a>
              )}
              {cs?.links?.figma && (
                <a {...go(zoomed, "Figma")} className="pill-btn pill-btn--light overview__go overview__go--inline" href={cs.links.figma} target="_blank" rel="noopener noreferrer">
                  {t({ ko: "Figma 파일", en: "Figma file", ru: "Файл Figma" })} ↗
                </a>
              )}
              {cs?.links?.behance && (
                <a {...go(zoomed, "Behance")} className="pill-btn pill-btn--light overview__go overview__go--inline" href={cs.links.behance} target="_blank" rel="noopener noreferrer">
                  <BehanceIcon /> Behance <span aria-hidden="true">↗</span>
                </a>
              )}
              {cs?.links?.prototype && (
                <a {...go(zoomed, "прототип")} className="pill-btn pill-btn--light overview__go overview__go--inline" href={cs.links.prototype} target="_blank" rel="noopener noreferrer">
                  {t({ ko: "프로토타입 열기", en: "Open the prototype", ru: "Открыть прототип" })} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>

    <div className="container">
      <aside className="work-ai" aria-labelledby="work-ai-title">
        <h2 id="work-ai-title" className="work-ai__title">
          {t({ ko: "AI 활용에 대해", en: "About AI", ru: "Как я использую ИИ" })}
        </h2>
        <div className="work-ai__text">
          <p>
            {t({
              ko: "채용 공고와 최근 업계 트렌드를 참고해, 이번 포트폴리오에는 AI를 활용했습니다.",
              en: "Following job postings and recent industry trends, I used AI in this portfolio.",
              ru: "В этом портфолио я использую ИИ: сейчас этого ждут работодатели, и так уже работает вся индустрия.",
            })}
          </p>
          <p>
            {t({
              ko: "이 포트폴리오의 사이트들은 대부분 제가 예전에 직접 기획하고 디자인하고 코딩한 작업물이며, 이후 AI와 함께 리디자인했습니다.",
              en: "Most of the sites here I planned, designed and coded myself earlier, then redesigned with AI.",
              ru: "Большинство этих сайтов я когда-то сделала полностью сама, от идеи до вёрстки, а потом обновила с помощью ИИ.",
            })}
          </p>
        </div>
      </aside>
    </div>

    {/* every project as plain HTML, for keyboard, screen reader and search engines */}
    <section className="work-list container" aria-labelledby="work-list-title">
      <h3 id="work-list-title" className="kicker">
        {t({ ko: "전체 목록", en: "All projects", ru: "Все проекты" })}
      </h3>
      <ol>
        {work.map((item, i) => (
          <li
            key={item.id}
            className="work-list__row"
            onClick={(e) => {
              // a click anywhere on the row opens the details; its own links and buttons keep working
              if (e.target.closest("a, button")) return;
              hidePeek();
              openFromList(i, { currentTarget: e.currentTarget.querySelector(".work-list__actions button") });
            }}
            onPointerEnter={(e) => e.pointerType === "mouse" && showPeek(item, e)}
            onPointerMove={(e) => e.pointerType === "mouse" && movePeek(e)}
            onPointerLeave={hidePeek}
          >
            <span className="work-list__no">{String(i + 1).padStart(2, "0")}</span>
            <span className="work-list__title">
              {t(item.title)}
              {item.flag && (
                <span className={flagCls(item)}>
                  {t(item.flag)}
                </span>
              )}
            </span>
            <span className="work-list__cat">{t(item.category)}</span>
            <span className="work-list__year">{item.year}</span>
            <span className="work-list__actions">
              <button type="button" className="pill-btn" onClick={(e) => openFromList(i, e)}>
                {t({ ko: "설명", en: "Details", ru: "Подробнее" })}
              </button>
              {caseStudies[item.caseStudy]?.links?.compare && (
                <a {...go(item, "было → стало")} className="pill-btn" href={compareUrl(caseStudies[item.caseStudy].links.compare, lang)} target="_blank" rel="noopener noreferrer">
                  {t(COMPARE)} <span aria-hidden="true">↔</span>
                </a>
              )}
              {item.href && (
                <a {...go(item, "сайт")} className="pill-btn" href={previewUrl(item.href, lang)} target="_blank" rel="noopener noreferrer">
                  {t({ ko: "사이트", en: "Site", ru: "Сайт" })} <span aria-hidden="true">↗</span>
                </a>
              )}
              {caseStudies[item.caseStudy]?.links?.casePage && (
                <a {...go(item, "кейс")} className="pill-btn" href={`${import.meta.env.BASE_URL}${caseStudies[item.caseStudy].links.casePage.replace(/^\//, "")}`} target="_blank" rel="noopener noreferrer">
                  {t(caseStudies[item.caseStudy].links.casePageLabel || { ko: "케이스", en: "Case", ru: "Кейс" })} <span aria-hidden="true">↗</span>
                </a>
              )}
              {caseStudies[item.caseStudy]?.links?.brandbook && (
                <a {...go(item, "брендбук")} className="pill-btn" href={`${import.meta.env.BASE_URL}${caseStudies[item.caseStudy].links.brandbook.replace(/^\//, "")}`} target="_blank" rel="noopener noreferrer">
                  {t({ ko: "브랜드북", en: "Brand book", ru: "Брендбук" })} <span aria-hidden="true">↗</span>
                </a>
              )}
              {!item.href && caseStudies[item.caseStudy]?.links?.prototype && (
                <a {...go(item, "прототип")} className="pill-btn" href={caseStudies[item.caseStudy].links.prototype} target="_blank" rel="noopener noreferrer">
                  {t(protoLabel)} <span aria-hidden="true">↗</span>
                </a>
              )}
              {!item.href && !caseStudies[item.caseStudy]?.links?.prototype && caseStudies[item.caseStudy]?.links?.figma && (
                <a {...go(item, "Figma")} className="pill-btn" href={caseStudies[item.caseStudy].links.figma} target="_blank" rel="noopener noreferrer">
                  Figma <span aria-hidden="true">↗</span>
                </a>
              )}
            </span>
          </li>
        ))}
      </ol>
      {/* the hovered project's GIF follows the cursor (mouse only) */}

      <div ref={peek} className="work-peek" aria-hidden="true">
        <img ref={peekImg} alt="" decoding="async" />
        <video ref={peekVid} muted loop playsInline preload="none" hidden />
      </div>
    </section>
    </>
  );
}
