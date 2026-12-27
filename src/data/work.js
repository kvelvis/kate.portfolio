// Projects on the sphere and in the project list.
// `image` is the picture on the sphere; `gif` (optional) an animated preview (webgl/gif.js, video.js).
// Text: a string or { ko, en }.

// still screenshots of each site's first screen (no motion: it pulled attention from the work)
import hanmiImg from "../assets/work/hanmi.jpg";
import cubeShot from "../assets/work/shot-cube.webp"; // the English version of the site
import siyazuShot from "../assets/work/shot-siyazu.webp";
import feevShot from "../assets/work/shot-feev.webp";
import gattoShot from "../assets/work/shot-gatto.webp";
import danoShot from "../assets/work/shot-dano.webp";
import lookbookShot from "../assets/work/shot-lookbook.webp";
import cubeAdminShot from "../assets/work/shot-cubeadmin.webp";

// files in public/ (the site may live in a sub-folder, e.g. GitHub Pages)
const pub = (path) => import.meta.env.BASE_URL + path;

// `hidden: true` keeps a project in the file but off the site
const all = [
  {
    id: "cube",
    title: { ko: "큐브성형외과의원", en: "Cube Clinic" },
    category: { ko: "메디컬", en: "Medical" },
    year: "2026",
    image: cubeShot,
    href: "/cases/cubehospital/index.html",
    caseStudy: "cube",
    desc: {
      ko: "가상의 성형외과 웹사이트 · 어느 화면에서든 바로 상담 예약, 휴대폰 인증까지.",
      en: "A website for a fictional plastic surgery clinic · book from anywhere on the page, with phone verification.",
    },
  },
  {
    id: "axisy",
    title: { ko: "AXIS-Y 캠페인", en: "AXIS-Y Campaign", ru: "Кампания AXIS-Y" },
    category: { ko: "캠페인 · 뷰티", en: "Campaign · Beauty", ru: "Кампания · бьюти" },
    year: "2026",
    image: pub("cases/axis-y/cover-1376.jpg"),
    href: "",
    caseStudy: "axisy",
    flag: { ko: "360° 캠페인", en: "360° campaign", ru: "360°-кампания" },
    flagTone: "green", // green mark + frame, its own colour
    desc: {
      ko: "AXIS-Y 세럼의 러시아 시장용 360° 캠페인 콘셉트 · 기획부터 디자인까지 1인 작업.",
      en: "A 360° campaign concept for an AXIS-Y serum in Russia · from idea to design, solo.",
      ru: "Концепт 360°-кампании сыворотки AXIS-Y для России · от идеи до дизайна, в одиночку.",
    },
  },
  {
    id: "siyazu",
    title: { ko: "시야주", en: "Siyazu", ru: "Siyazu" },
    category: { ko: "리디자인 · 커머스", en: "Redesign · Commerce", ru: "Редизайн · e-commerce" },
    year: "2026",
    image: siyazuShot,
    href: "/cases/siyazu/index.html",
    caseStudy: "siyazu",
    // marked on the sphere caption, the project panel and the list
    flag: { ko: "결제까지 구현", en: "Checkout included", ru: "С оформлением заказа" },
    desc: {
      ko: "패션 브랜드 쇼핑몰 리디자인 · PC에서도 편하게 찾고 주문까지.",
      en: "A fashion store redesign · easy to browse and order on a computer too.",
      ru: "Редизайн магазина модного бренда · удобно искать и заказывать и с компьютера.",
    },
  },
  {
    id: "cubeadmin",
    title: { ko: "큐브성형외과 관리자", en: "Cube Clinic Admin" },
    category: { ko: "어드민 · 대시보드", en: "Admin · Dashboard" },
    year: "2026",
    image: cubeAdminShot,
    href: "/cases/cubehospital/admin/index.html",
    caseStudy: "cubeadmin",
    desc: {
      ko: "병원 홈페이지와 이어지는 관리자 페이지 · 예약 확인부터 확정, 일정 변경까지.",
      en: "The admin side of the clinic website · check, confirm and move bookings.",
    },
  },
  {
    id: "lookbook",
    title: { ko: "AI 룩북", en: "AI Lookbook", ru: "ИИ-лукбук" },
    category: { ko: "AI 비주얼 · 패션", en: "AI visuals · Fashion", ru: "ИИ-визуал · мода" },
    year: "2026",
    image: lookbookShot,
    href: "",
    caseStudy: "lookbook",
    flag: { ko: "AI 이미지", en: "AI imagery", ru: "ИИ-изображения" },
    flagTone: "sand", // camel mark + frame: its own colour, not the blue of Siyazu
    desc: {
      ko: "실제 ZARA 의상을 입힌 AI 룩북 · 촬영 없이 만든 패션 화보.",
      en: "An AI lookbook in real ZARA clothes · a fashion shoot with no camera.",
      ru: "ИИ-лукбук в настоящей одежде ZARA · фотосъёмка без камеры.",
    },
  },
  {
    id: "dano",
    title: { ko: "단어", en: "Dano", ru: "Dano" },
    category: { ko: "앱 · Weavy, Kling", en: "App · Weavy, Kling", ru: "Приложение · Weavy, Kling" },
    year: "2026",
    image: danoShot,
    href: "",
    caseStudy: "dano",
    flag: { ko: "개인 프로젝트", en: "Personal project", ru: "Личный проект" },
    flagTone: "own", // Dano yellow mark + frame: idea, research and design are all mine
    desc: {
      ko: "알림으로 배우는 한국어 단어 앱 컨셉 · 기획부터 UI 디자인까지.",
      en: "A concept for a Korean vocabulary app that teaches through notifications · planning to UI design.",
      ru: "Концепт приложения для изучения корейских слов по уведомлениям · от идеи до UI-дизайна.",
    },
  },
  {
    id: "feev",
    title: "FEEV",
    category: { ko: "리디자인 · 캠페인", en: "Redesign · Campaign", ru: "Редизайн · кампания" },
    year: "2026",
    image: feevShot,
    href: "/cases/feev/index.html",
    caseStudy: "feev",
    desc: {
      ko: "립 글로스 캠페인 사이트 리디자인 · 광고의 에너지를 사이트로.",
      en: "A lip-gloss campaign site redesign · bringing the ads’ energy to the site.",
      ru: "Редизайн сайта кампании блеска для губ · энергия рекламы на сайте.",
    },
  },
  {
    id: "gatto",
    title: { ko: "묘한 커피", en: "Myohan Coffee", ru: "Myohan Coffee" },
    category: { ko: "브랜딩 · 웹사이트", en: "Branding · Website", ru: "Брендинг · сайт" },
    year: "2026",
    image: gattoShot,
    href: "/cases/cat cafe/renew/index.html",
    caseStudy: "gatto",
    flag: { ko: "로고 · 브랜딩", en: "Logo & branding", ru: "Логотип и брендинг" },
    flagTone: "heart", // pink-red mark + frame instead of the default blue
    desc: {
      ko: "고양이 입양 카페 브랜딩 & 웹사이트 · 고양이를 보고 바로 만남 예약.",
      en: "Branding and a website for a cat-adoption café · see a cat, book a visit.",
      ru: "Брендинг и сайт кафе, где берут котов из приюта · посмотреть кота и записаться на встречу.",
    },
  },
  {
    id: "hanmi",
    hidden: true, // off the site for now (not strong enough); remove this line to bring it back
    title: { ko: "한미반도체", en: "Hanmi Semiconductor", ru: "Hanmi Semiconductor" },
    category: { ko: "리디자인 · 기업 사이트", en: "Redesign · Corporate", ru: "Редизайн · корпоративный сайт" },
    year: "2026",
    image: hanmiImg,
    href: "/cases/hanmi/index.html",
    caseStudy: "hanmi",
    desc: {
      ko: "B2B 반도체 장비 기업 사이트 리디자인. 주요 페이지 15개와 A/S 엔지니어 캐릭터.",
      en: "A redesign of a B2B semiconductor equipment maker’s site: 15 key pages and an A/S engineer character.",
      ru: "Редизайн сайта B2B-производителя оборудования для полупроводников: 15 ключевых страниц и персонаж — инженер сервисной службы.",
    },
  },
];

export const work = all.filter((w) => !w.hidden);
