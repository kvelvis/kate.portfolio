/* AI Lookbook — language, contact sheet, lightbox, reveal on scroll */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- photos (order = data-i in the page) ---------- */
  const PHOTOS = [
    { f: "navy-1", look: "01", w: 1800, h: 2049, pose: "pHip" },
    { f: "navy-2", look: "01", w: 1800, h: 2430, pose: "pFront" },
    { f: "navy-3", look: "01", w: 1800, h: 2776, pose: "pCrouch" },
    { f: "oat-1", look: "02", w: 1800, h: 3091, pose: "front" },
    { f: "oat-2", look: "02", w: 1800, h: 2727, pose: "back" },
    { f: "stripe-1", look: "03", w: 1800, h: 2236, pose: "pTurn" },
    { f: "stripe-2", look: "03", w: 1800, h: 2236, pose: "pCross" },
    { f: "stripe-3", look: "03", w: 1800, h: 2235, pose: "pBack" },
    { f: "stripe-4", look: "03", w: 1800, h: 2235, pose: "pFloor" },
  ];

  /* ---------- text ---------- */
  const T = {
    en: {
      back: "Portfolio",
      eyebrow: "Fashion lookbook · generated",
      lead: "Three looks, nine frames, no studio and no camera. The clothes are real Zara pieces; the models, poses, light and sets are generated.",
      fLooks: "Looks", fFrames: "Frames", fTools: "Tools", fYear: "Year",
      heroCap: "Look 03 — over the shoulder",
      statement: "The hard part of an AI shoot isn’t one beautiful picture. It’s the <em>second</em> one — the same face, the same knit, the same light, in a new pose.",
      n1: "Sheer rib-knit polo cardigan, navy", n2: "Pleated check wool trousers", n3: "Black leather loafers",
      o1: "Chunky zip-up knit with suede placket and elbow patches", o2: "Light wash straight jeans",
      oatNote: "Front and back of the same garment: the zip, the patches and the label on the jeans stay where they belong.",
      s1: "Layered henley tee, navy over white", s2: "Candy-stripe wide trousers", s3: "Pink socks, magenta suede sneakers",
      front: "Front", back2: "Back", pFront: "Front", pHip: "Hand on hip", pCrouch: "Crouch, with shoes",
      pTurn: "Over the shoulder", pCross: "Cross-legged", pBack: "From behind", pFloor: "On the floor, with sneakers",
      sheetTitle: "Contact sheet",
      sheetText: "All nine frames side by side. Each look keeps one model and one outfit from the first frame to the last.",
      prTitle: "How a look is made",
      st1: "Garments", st1t: "The garments are real pieces from Zara. The task is to carry them over faithfully: fabric, knit, fit, colour and every detail.",
      st2: "Casting", st2t: "One model per look, kept the same across the series: face, hair, skin and proportions.",
      st3: "Shoot", st3t: "Poses, angle and light are directed frame by frame, then the best takes are selected and retouched.",
      disclaimer: "Unofficial concept, not affiliated with or commissioned by Zara. The garments are real Zara pieces; the models are AI-generated and are not real people.",
      look: "Look", close: "Close", prev: "Previous", next: "Next",
    },
    ko: {
      back: "포트폴리오",
      eyebrow: "패션 룩북 · AI 생성",
      lead: "세 가지 룩, 아홉 컷. 스튜디오도 카메라도 없이 만들었습니다. 옷은 실제 ZARA 제품이고, 모델, 포즈, 조명, 배경은 AI로 생성했습니다.",
      fLooks: "룩", fFrames: "컷", fTools: "도구", fYear: "연도",
      heroCap: "Look 03 — 어깨 너머로",
      statement: "AI 촬영에서 어려운 건 멋진 한 장이 아니라 <em>두 번째</em> 컷입니다. 같은 얼굴, 같은 니트, 같은 빛을 새로운 포즈에서 그대로 유지하는 것.",
      n1: "시스루 립 니트 폴로 가디건, 네이비", n2: "핀턱 체크 울 팬츠", n3: "블랙 레더 로퍼",
      o1: "스웨이드 지퍼 라인과 엘보 패치가 있는 청키 집업 니트", o2: "라이트 워싱 스트레이트 데님",
      oatNote: "같은 옷의 앞과 뒤. 지퍼, 엘보 패치, 데님 라벨이 제자리를 지킵니다.",
      s1: "네이비·화이트 레이어드 헨리넥 티", s2: "캔디 스트라이프 와이드 팬츠", s3: "핑크 양말, 마젠타 스웨이드 스니커즈",
      front: "앞", back2: "뒤", pFront: "정면", pHip: "허리에 손", pCrouch: "쭈그려 앉기, 신발 포함",
      pTurn: "어깨 너머로", pCross: "양반다리", pBack: "뒷모습", pFloor: "바닥에 앉아, 스니커즈 포함",
      sheetTitle: "Contact sheet",
      sheetText: "아홉 컷을 한눈에. 각 룩은 첫 컷부터 마지막 컷까지 같은 모델, 같은 옷을 유지합니다.",
      prTitle: "룩을 만드는 과정",
      st1: "의상", st1t: "옷은 실제 ZARA 제품입니다. 소재, 니트 조직, 핏, 컬러, 디테일을 그대로 옮기는 것이 과제입니다.",
      st2: "캐스팅", st2t: "룩마다 한 명의 모델. 얼굴, 헤어, 피부, 비율을 시리즈 내내 유지합니다.",
      st3: "촬영", st3t: "포즈, 앵글, 조명을 컷마다 디렉팅하고, 가장 좋은 컷을 골라 리터칭합니다.",
      disclaimer: "ZARA와 무관한 비공식 컨셉 작업입니다. 옷은 실제 ZARA 제품이며, 모델은 AI로 생성된 가상 인물입니다.",
      look: "Look", close: "닫기", prev: "이전", next: "다음",
    },
    ru: {
      back: "Портфолио",
      eyebrow: "Модный лукбук · сгенерирован",
      lead: "Три образа, девять кадров — без студии и камеры. Одежда настоящая, из Zara; модели, позы, свет и фон сгенерированы.",
      fLooks: "Образы", fFrames: "Кадры", fTools: "Инструменты", fYear: "Год",
      heroCap: "Look 03 — через плечо",
      statement: "Сложность ИИ-съёмки не в одном красивом кадре, а во <em>втором</em>: то же лицо, тот же трикотаж, тот же свет — в новой позе.",
      n1: "Тонкий кардиган-поло в рубчик, тёмно-синий", n2: "Шерстяные брюки в клетку со складками", n3: "Чёрные кожаные лоферы",
      o1: "Объёмный вязаный свитер на молнии, замшевая планка и налокотники", o2: "Светлые прямые джинсы",
      oatNote: "Перед и спина одной и той же вещи: молния, налокотники и нашивка на джинсах остаются на своих местах.",
      s1: "Двухслойная футболка-хенли, синяя поверх белой", s2: "Широкие брюки в яркую полоску", s3: "Розовые носки, замшевые кеды цвета маджента",
      front: "Перед", back2: "Спина", pFront: "Анфас", pHip: "Рука на бедре", pCrouch: "На корточках, с обувью",
      pTurn: "Через плечо", pCross: "По-турецки", pBack: "Спиной", pFloor: "На полу, с кедами",
      sheetTitle: "Contact sheet",
      sheetText: "Все девять кадров рядом. В каждом образе от первого кадра до последнего одна и та же модель и одна и та же одежда.",
      prTitle: "Как делается образ",
      st1: "Одежда", st1t: "Одежда — реальные вещи из Zara. Задача — перенести их точно: ткань, вязку, посадку, цвет и все детали.",
      st2: "Кастинг", st2t: "Одна модель на образ, одинаковая во всей серии: лицо, волосы, кожа, пропорции.",
      st3: "Съёмка", st3t: "Позы, ракурс и свет задаются для каждого кадра, потом лучшие дубли отбираются и ретушируются.",
      disclaimer: "Неофициальный концепт, не связан с Zara и сделан не по её заказу. Одежда — реальные вещи Zara; модели сгенерированы ИИ и не существуют.",
      look: "Look", close: "Закрыть", prev: "Назад", next: "Вперёд",
    },
  };
  // "back" (the garment side) shares a key name with "back" (to the portfolio) in the markup
  const keyOf = (el) => (el.dataset.t === "back" && el.closest("figure") ? "back2" : el.dataset.t);

  const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const guess = (navigator.language || "").slice(0, 2);
  let lang = [fromUrl, read("lang"), guess, "en"].find((l) => l && T[l]);

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-t]").forEach((el) => {
      const v = T[l][keyOf(el)];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll(".bar__lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    document.querySelectorAll(".sheet__grid li").forEach((li) => { li.dataset.look = `${T[l].look} ${PHOTOS[+li.dataset.i].look}`; });
    lb.querySelector(".lb__close").ariaLabel = T[l].close;
    lb.querySelector(".lb__prev").ariaLabel = T[l].prev;
    lb.querySelector(".lb__next").ariaLabel = T[l].next;
  }
  document.querySelectorAll(".bar__lang button").forEach((b) =>
    b.addEventListener("click", () => { write("lang", b.dataset.lang); write("lang-choice", b.dataset.lang); applyLang(b.dataset.lang); }),
  );

  /* ---------- contact sheet ---------- */
  const sheet = document.getElementById("sheet");
  sheet.innerHTML = PHOTOS.map((p, i) => `
    <li data-i="${i}" class="${i && PHOTOS[i - 1].look !== p.look ? "is-new" : ""}">
      <button class="shot" type="button" data-i="${i}">
        <img loading="lazy" decoding="async" src="img/${p.f}-900.webp" width="900" height="${Math.round(p.h / 2)}" alt="">
      </button>
    </li>`).join("");

  /* ---------- lightbox ---------- */
  const lb = document.getElementById("lb");
  const lbImg = lb.querySelector(".lb__img");
  const lbCap = lb.querySelector(".lb__cap");
  let cur = 0;
  let opener = null;
  const altOf = (p) => `${T[lang].look} ${p.look} · ${T[lang][p.pose]}`;
  function show(i) {
    cur = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[cur];
    lbImg.src = `img/${p.f}-1800.webp`;
    lbImg.alt = altOf(p);
    lbCap.textContent = `${String(cur + 1).padStart(2, "0")} / ${String(PHOTOS.length).padStart(2, "0")} · ${altOf(p)}`;
    new Image().src = `img/${PHOTOS[(cur + 1) % PHOTOS.length].f}-1800.webp`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".shot[data-i]");
    if (!b) return;
    opener = b;
    show(+b.dataset.i);
    lb.showModal();
    document.body.style.overflow = "hidden";
  });
  lb.querySelector(".lb__close").addEventListener("click", () => lb.close());
  lb.querySelector(".lb__prev").addEventListener("click", () => show(cur - 1));
  lb.querySelector(".lb__next").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", () => { document.body.style.overflow = ""; opener?.focus(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  applyLang(lang);

  /* ---------- reveal ---------- */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("in"));
})();
