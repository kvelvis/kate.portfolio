// Projects on the sphere and in the project list.
// `image` is the still, `gif` the animated preview (decoded by webgl/gif.js).
// Text: a string or { ko, en }.

import catPoster from "../assets/video/cat-poster.webp";
import hanmiImg from "../assets/work/hanmi.jpg";
import siyazuImg from "../assets/work/siyazu.jpg";
import catGif from "../assets/work/cat.gif";
import siyazuGif from "../assets/work/siyazu.gif";
import feevGif from "../assets/work/feev.gif";
import danoVideo from "../assets/work/dano.mp4"; // MP4 plays like a GIF (webgl/video.js)
import cubeGif from "../assets/work/cubehos.gif";
import lookbookVideo from "../assets/work/lookbook.mp4"; // crossfade of the studio shoot

// files in public/ (the site may live in a sub-folder, e.g. GitHub Pages)
const pub = (path) => import.meta.env.BASE_URL + path;

// `hidden: true` keeps a project in the file but off the site
const all = [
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
      ko: "AXIS-Y TXA 3% 세럼의 러시아 시장용 비공식 콘셉트 캠페인 「Drop of Sun」. 기획부터 온라인·오프라인 디자인까지 1인 작업.",
      en: "“Drop of Sun”, an unofficial concept campaign for the AXIS-Y TXA 3% serum in the Russian market. Concept to online and offline design, done solo.",
      ru: "«Капля солнца» — неофициальная концепт-кампания сыворотки AXIS-Y TXA 3% для российского рынка. От идеи до онлайн- и офлайн-дизайна, в одиночку.",
    },
  },
  {
    id: "lookbook",
    title: { ko: "AI 룩북", en: "AI Lookbook", ru: "ИИ-лукбук" },
    category: { ko: "AI 비주얼 · 패션", en: "AI visuals · Fashion", ru: "ИИ-визуал · мода" },
    year: "2026",
    image: pub("cases/lookbook/img/studio-sofa.webp"),
    gif: lookbookVideo,
    href: "",
    caseStudy: "lookbook",
    flag: { ko: "AI 이미지", en: "AI imagery", ru: "ИИ-изображения" },
    flagTone: "sand", // camel mark + frame: its own colour, not the blue of Siyazu
    desc: {
      ko: "실제 ZARA 의상으로 만든 비공식 AI 룩북. 스튜디오 화보와 스트라이프 화보, 모델도 AI로 생성했습니다.",
      en: "An unofficial AI lookbook in real ZARA clothes: a studio shoot and a second, striped look. The model is AI-generated too.",
      ru: "Неофициальный ИИ-лукбук в настоящей одежде ZARA: студийная съёмка и вторая, в полоску. Модель тоже сгенерирована.",
    },
  },
  {
    id: "dano",
    title: { ko: "단어", en: "Dano", ru: "Dano" },
    category: { ko: "앱 · Weavy, Kling", en: "App · Weavy, Kling", ru: "Приложение · Weavy, Kling" },
    year: "2026",
    gif: danoVideo,
    href: "",
    caseStudy: "dano",
    flag: { ko: "개인 프로젝트", en: "Personal project", ru: "Личный проект" },
    flagTone: "own", // Dano yellow mark + frame: idea, research and design are all mine
    desc: {
      ko: "알림으로 배우는 한국어 단어 앱 컨셉 · 기획부터 UI 디자인까지.",
      en: "A concept for a Korean vocabulary app that teaches through notifications: planning to UI design.",
      ru: "Концепт приложения для изучения корейских слов по уведомлениям: от идеи до UI-дизайна.",
    },
  },
  {
    id: "siyazu",
    title: { ko: "시야주", en: "Siyazu", ru: "Siyazu" },
    category: { ko: "리디자인 · 커머스", en: "Redesign · Commerce", ru: "Редизайн · e-commerce" },
    year: "2026",
    image: siyazuImg,
    gif: siyazuGif,
    href: "/cases/siyazu/index.html",
    caseStudy: "siyazu",
    // marked on the sphere caption, the project panel and the list
    flag: { ko: "결제까지 구현", en: "Checkout included", ru: "С оформлением заказа" },
  },
  {
    id: "feev",
    title: "FEEV",
    category: { ko: "리디자인 · 캠페인", en: "Redesign · Campaign", ru: "Редизайн · кампания" },
    year: "2026",
    image: pub("cases/feev/img/web/main-girl-1376.webp"),
    gif: feevGif,
    href: "/cases/feev/index.html",
    caseStudy: "feev",
  },
  {
    id: "gatto",
    title: { ko: "묘한 커피", en: "Myohan Coffee", ru: "Myohan Coffee" },
    category: { ko: "브랜딩 · 웹사이트", en: "Branding · Website", ru: "Брендинг · сайт" },
    year: "2026",
    image: catPoster,
    gif: catGif,
    href: "/cases/cat cafe/renew/index.html",
    caseStudy: "gatto",
    flag: { ko: "로고 · 브랜딩", en: "Logo & branding", ru: "Логотип и брендинг" },
    flagTone: "heart", // pink-red mark + frame instead of the default blue
    desc: {
      ko: "고양이 입양 카페 브랜딩 & 웹사이트 컨셉.",
      en: "Branding and a website concept for a cat-adoption café.",
      ru: "Брендинг и концепт сайта для кафе, где можно взять кота из приюта.",
    },
  },
  {
    id: "cube",
     title: { ko: "큐브성형외과의원", en: "Cube Clinic", ru: "Cube Clinic" },
    category: { ko: "메디컬", en: "Medical", ru: "Медицина" },
    year: "2026",
    gif: cubeGif,
    image: pub("cases/cubehospital/img/photos/welcome-bg-1600.jpg"),
    href: "/cases/cubehospital/index.html",
    caseStudy: "cube",
    desc: {
      ko: "가상의 성형외과 웹사이트. 첫 화면에서 바로 상담 예약까지 이어지도록 설계. 디자인 시스템(토큰·컴포넌트)으로 치과 버전까지 확장.",
      en: "A website for a fictional plastic surgery clinic, built so visitors can book a consultation from the first screen. A design system (tokens and components) extends it to a dental clinic.",
      ru: "Сайт вымышленной клиники пластической хирургии.",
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
