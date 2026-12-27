// Project panel content, keyed by work.js → caseStudy. Text: a string or { ko, en }.

export const caseStudies = {
  axisy: {
    title: "AXIS-Y Campaign",
    titleEn: { ko: "AXIS-Y TXA 3% 세럼 콘셉트 캠페인 「Drop of Sun」", en: "“Drop of Sun”: a concept campaign for the AXIS-Y TXA 3% serum", ru: "«Капля солнца»: концепт-кампания сыворотки AXIS-Y TXA 3%" },
    period: "2026.12",
    role: { ko: "1인 작업", en: "Solo project", ru: "Всё сама" },
    tools: ["Figma", { ko: "AI 이미지 생성", en: "AI image generation", ru: "Генерация изображений ИИ" }, { ko: "3D 렌더", en: "3D render", ru: "3D-рендер" }],
    story: [
      {
        title: { ko: "컨셉", en: "Concept", ru: "Концепция" },
        text: {
          ko: "‘한 방울의 세럼이 작은 태양이 된다’는 콘셉트로, 아직 덜 알려진 AXIS-Y 세럼의 러시아 시장용 캠페인을 처음부터 만들었습니다. 슬로건과 AI 비주얼부터 랜딩, Ozon·Wildberries 카드, SNS 영상·스토리 키트, 3D 포토존, 인쇄물까지 혼자 작업했습니다. AXIS-Y와 무관한 비공식 콘셉트입니다.",
          en: "Built around “a drop of serum becomes a small sun”, a campaign made from scratch for a lesser-known AXIS-Y serum in the Russian market. I did it all myself: slogans and AI visuals, the landing page, Ozon and Wildberries cards, a social video and story kit, a 3D photo zone and print. An unofficial concept, not affiliated with AXIS-Y.",
          ru: "Идея «капля сыворотки становится маленьким солнцем»: кампания с нуля для малоизвестной сыворотки AXIS-Y на российском рынке. Всё сделала сама: слоганы и ИИ-визуалы, лендинг, карточки Ozon и Wildberries, видео и сторис-кит для соцсетей, 3D-фотозону и полиграфию. Неофициальный концепт, не связан с AXIS-Y.",
        },
      },
    ],
    links: {
      livePage: "/cases/axis-y/index.html", // the PDF's slides as one scrolling page, shown in the live window
      casePage: "/cases/axis-y/AXIS-Y_Drop-of-Sun_Vlasova.pdf",
      casePageLabel: { ko: "PDF 포트폴리오 보기", en: "View PDF", ru: "Смотреть PDF" },
    },
  },
  lookbook: {
    title: "AI Lookbook",
    titleEn: { ko: "실제 ZARA 의상으로 만든 AI 룩북", en: "An AI lookbook in real Zara clothes", ru: "ИИ-лукбук в настоящей одежде Zara" },
    period: { ko: "2026.12", en: "2026.12", ru: "2026.12" },
    tools: ["Figma Weave", "Nano Banana 2.1"],
    lighthouse: 94, // Lighthouse desktop performance on the live page (2026.12); accessibility and SEO 100, HTML with no errors
    story: [
      {
        title: { ko: "컨셉", en: "Concept", ru: "Концепция" },
        text: {
          ko: "실제 촬영 없이 AI로 만든 ZARA 룩북입니다. 모델도 AI로 생성했고, 모든 컷에서 같은 얼굴·의상·조명이 유지되도록 하는 것이 목표였습니다. 옷은 실제 ZARA 제품이며, ZARA와 무관한 비공식 작업입니다.",
          en: "A ZARA lookbook made with AI, without a real photo shoot. The model is AI-generated too; the goal was the same face, outfit and light in every frame. The clothes are real ZARA pieces; this is an unofficial project, not affiliated with ZARA.",
          ru: "Лукбук ZARA, сделанный ИИ без настоящей съёмки. Модель тоже сгенерирована; цель — одно и то же лицо, одежда и свет во всех кадрах. Одежда — реальные вещи ZARA; работа неофициальная и не связана с ZARA.",
        },
      },
    ],
    links: {
      // the lookbook itself (public/cases/lookbook/index.html)
      casePage: "/cases/lookbook/index.html",
      casePageLabel: { ko: "룩북 보기", en: "View lookbook", ru: "Смотреть лукбук" },
    },
  },
  dano: {
    title: "Dano 단어",
    titleEn: { ko: "알림으로 배우는 한국어 단어 앱", en: "Learn Korean words from your notifications", ru: "Учите корейские слова по уведомлениям" },
    period: "2026.11",
    role: { ko: "기획 · 리서치 · UI 디자인 (개발 전 컨셉)", en: "Planning · research · UI design (concept, not developed)", ru: "Идея · исследование · UI-дизайн (концепт, без разработки)" },
    tools: ["Figma", "Weavy"],
    lighthouse: 96, // Lighthouse desktop performance on the live page (2026.12); accessibility and SEO 100, HTML with no errors
    fontCss: ["https://fonts.googleapis.com/css2?family=Gothic+A1:wght@400;700;800&display=swap"],
    story: [
      {
        title: { ko: "컨셉", en: "Concept", ru: "Концепция" },
        text: {
          ko: "시험 전에 단어를 반복해서 외우고 싶었던 제 경험에서 시작한 앱입니다. 따로 시간을 내지 않아도 단어와 뜻이 잠금화면 알림으로 도착하고, 주제·빈도·시간대 설정, 단어 팩, TOPIK D‑day를 제공합니다. 마스코트는 러시아 동화의 ‘학자 고양이’에서 가져온, 빨간 털실을 든 검은 고양이입니다.",
          en: "An app that grew out of my own wish to drill words before exams. Words and their meanings arrive as lock-screen notifications, so there’s no need to set time aside; you choose topics, frequency and hours, and get word packs and a TOPIK countdown. The mascot, a black cat with a red ball of yarn, comes from the “learned cat” of Russian fairy tales.",
          ru: "Приложение выросло из моего желания повторять слова перед экзаменами. Слова и их значения приходят уведомлениями на экран блокировки, так что специально выделять время не нужно; можно выбрать темы, частоту и время, есть готовые наборы слов и отсчёт до TOPIK. Маскот — чёрный кот с красным клубком, «кот учёный» из русских сказок.",
        },
      },
    ],
    links: {
      // separate long-read page about the project (public/cases/dano/index.html)
      casePage: "/cases/dano/index.html",
      behance: "https://www.behance.net/gallery/259203145/Dano-Korean-Vocabulary-App-UIUX-Case-Study",
      figma: "https://www.figma.com/design/ziA3DZKe7lxjrnYEWaA6Yj/Dano_App_project?node-id=0-1",
    },
  },
  gatto: {
    title: "묘한 커피",
    titleEn: "Myohan Coffee",
    period: "2026.11",
    tools: ["Figma", "Illustrator", "Weavy", "Kling", "HTML · CSS · JS", "GSAP", "Lenis"],
    lighthouse: 99, // Lighthouse desktop performance on the live page (2026.12); accessibility and SEO 100, HTML with no errors
    links: { brandbook: "/cases/cat cafe/renew/brand.html" },
    story: [
      {
        title: { ko: "컨셉", en: "Concept", ru: "Концепция" },
        text: {
          ko: "카페에서 고양이를 직접 입양할 수 있다는 아이디어로 만든 오리지널 브랜드입니다. 이름은 묘(猫, 고양이)와 ‘묘하다’를 겹쳤고, 마스코트 ‘콩이’는 별 모양 눈동자와 길에서 살아온 흔적인 물린 귀를 가진 고양이입니다. 사이트에서는 고양이 프로필(성격, 건강, 잘 맞는 가정)을 보고 바로 4단계로 만남을 예약할 수 있으며, 입양을 강조하면서도 카페 메뉴와 방문 정보가 묻히지 않도록 균형을 맞췄습니다.",
          en: "An original brand for a café where you can adopt a cat. The name joins 묘 (cat) and 묘하다 (mysterious); the mascot Kongi has star-shaped pupils and a nicked ear from life on the street. On the site you read a cat’s profile (character, health, which homes suit it) and book a visit in four steps; adoption leads, but the menu and visit info don’t get lost.",
          ru: "Оригинальный бренд кафе, где можно взять кота из приюта. Название соединяет 묘 («кот») и 묘하다 («загадочный»); у маскота Конги глаза-звёздочки и надорванное ухо — след жизни на улице. На сайте можно посмотреть профиль кота (характер, здоровье, каким семьям подходит) и записаться на встречу в четыре шага; приют на первом плане, но меню и информация о визите не теряются.",
        },
      },
    ],
  },
  feev: {
    title: "FEEV",
    titleEn: "",
    period: "2026.11",
    tools: ["Figma", "Three.js", "Weavy", "Claude (AI)"],
    lighthouse: 96, // Lighthouse desktop performance on the live page (2026.12); accessibility and SEO 100, HTML with no errors
    story: [
      {
        title: { ko: "컨셉", en: "Concept", ru: "Концепция" },
        text: {
          ko: "미니멀한 기존 사이트와 밝고 화려한 광고 사이의 온도 차이를 줄이는 리디자인입니다. 메인에는 입술에서 부풀어 터지는 3D 버블을 두어 제품 이름(버블 글로스)과 톡 터지는 사용감을 직접 터뜨려 보며 느끼게 했고, 캠페인 페이지 안에서 바로 색을 고르고 장바구니에 담을 수 있게 했습니다. 광고처럼 즐겁되 쇼핑이 불편해지지 않도록 효과를 하나씩 더하며 균형을 확인했습니다.",
          en: "A redesign that closes the gap between the brand’s minimal site and its bright, loud ads. The main visual is a 3D bubble that swells from the lips and pops, so you feel the product’s name (Bubble Gloss) and its plumping pop by popping it yourself; you can pick a shade and add it to the cart right on the campaign page. I added effects one at a time, checking it stayed as fun as the ads without getting in the way of shopping.",
          ru: "Редизайн, который сближает минималистичный сайт бренда с его яркой, броской рекламой. На главном экране — 3D-пузырь, который надувается из губ и лопается: название продукта (Bubble Gloss) и эффект плампинга чувствуешь, лопая его сам; выбрать оттенок и положить в корзину можно прямо на странице кампании. Эффекты я добавляла по одному и проверяла, чтобы было весело, как в рекламе, но не мешало покупке.",
        },
      },
    ],
  },
  siyazu: {
    title: "SIYAZU",
    titleEn: { ko: "웹사이트 리디자인", en: "Website redesign", ru: "Редизайн сайта" },
    period: "2026.11",
    tools: ["Figma", "HTML", "CSS", "JavaScript", "Bootstrap 5"],
    lighthouse: 96, // Lighthouse desktop performance on the live page (2026.12); accessibility and SEO 100, HTML with no errors
    credits: [{ label: { ko: "원본 사이트", en: "Original site", ru: "Оригинальный сайт" }, value: "siyazu.co.kr", href: "https://m.siyazu.co.kr/" }],
    story: [
      {
        title: { ko: "컨셉", en: "Concept", ru: "Концепция" },
        text: {
          ko: "플랫폼에서 인기 있는 패션 브랜드지만 자사몰은 모바일 위주라 PC에서 쇼핑하기 불편했습니다. 메뉴를 네 개로 정리하고 필터·퀵뷰를 더했으며, 사이즈 추천부터 비회원 주문, 배송 조회까지 실제 쇼핑몰처럼 동작하도록 만들었습니다.",
          en: "A popular fashion brand on the marketplaces whose own store was built for phones and awkward on a computer. I cut the menu to four items, added filters and quick view, and made the whole order work like a real store, from size advice to guest checkout and delivery tracking.",
          ru: "Популярный бренд одежды на маркетплейсах, но его собственный магазин сделан под телефон и неудобен с компьютера. Я сократила меню до четырёх пунктов, добавила фильтры и быстрый просмотр и сделала весь путь заказа рабочим, как в настоящем магазине: от подбора размера до заказа без регистрации и отслеживания доставки.",
        },
      },
    ],
  },
  hanmi: {
    title: "한미반도체",
    titleEn: { ko: "웹사이트 리디자인", en: "Website redesign", ru: "Редизайн сайта" },
    period: "2026.11",
    tools: ["Figma", { ko: "Figma AI (이미지 생성)", en: "Figma AI", ru: "Figma AI" }, "HTML", "CSS", "JavaScript"],
    story: [
      {
        title: { ko: "컨셉", en: "Concept", ru: "Концепция" },
        text: {
          ko: "HBM 본딩 장비 세계 1위 기술력을 가진 기업답게, 첨단 기술 기업의 신뢰감과 마케팅 임팩트를 함께 전달하는 B2B 사이트를 목표로 했습니다.",
          en: "For the world’s No. 1 maker of HBM bonding equipment, the goal was a B2B site that delivers both the trust of a high-tech company and real marketing impact.",
          ru: "Для мирового лидера в производстве оборудования для HBM-бондинга — B2B-сайт, который передаёт и доверие к высокотехнологичной компании, и реальный маркетинговый эффект.",
        },
      },
      {
        title: { ko: "이 프로젝트를 고른 이유", en: "Why this project", ru: "Почему этот проект" },
        text: {
          ko: "화려한 브랜드 사이트뿐 아니라 정보가 많은 B2B 기업 사이트도 설계할 수 있다는 걸 보여주고 싶었습니다. 기술력은 세계 1위인데 사이트는 오래되고 현대적이지 않아 보여서, 리디자인할 이유가 분명했습니다.",
          en: "I wanted to show I can design an information-heavy B2B corporate site, not only flashy brand sites. The company leads the world in its field, but its site looked old and dated, so the reason to redesign was clear.",
          ru: "Хотелось показать, что я умею проектировать насыщенный информацией корпоративный B2B-сайт, а не только яркие бренд-сайты. Компания — мировой лидер в своей области, но сайт выглядел старым, так что причина для редизайна была очевидна.",
        },
      },
      {
        title: { ko: "기존 사이트의 과제", en: "Problems with the old site", ru: "Проблемы старого сайта" },
        items: [
          { text: { ko: "메뉴 8개와 아이콘이 나열되어 정보 구조가 복잡함", en: "Eight menus plus a row of icons made the structure confusing", ru: "Восемь пунктов меню и ряд иконок запутывали структуру" } },
          {
            text: {
              ko: "메인 영상이 화면 중앙에 작게 배치되어 첫인상의 임팩트가 약함",
              en: "The main video sat small in the middle of the screen, so the first impression was weak",
              ru: "Главное видео было маленьким в центре экрана, поэтому первое впечатление было слабым",
            },
          },
          {
            text: {
              ko: "제품 페이지는 긴 사이드 메뉴에서 모델을 하나씩 찾아야 해 비교와 탐색이 불편함",
              en: "On product pages you had to dig through a long side menu model by model, which made comparing hard",
              ru: "На страницах продуктов приходилось перебирать длинное боковое меню модель за моделью, сравнивать было трудно",
            },
          },
        ],
      },
      {
        title: { ko: "리디자인 포인트", en: "Redesign points", ru: "Что изменено" },
        items: [
          {
            term: { ko: "딥 네이비 & 블루 톤", en: "Deep navy & blue", ru: "Глубокий тёмно-синий и синий" },
            text: { ko: "반도체·첨단 기술 이미지를 강조하고 브랜드 컬러와 연결", en: "Stresses the semiconductor, high-tech image and ties into the brand colour", ru: "Подчёркивает образ полупроводников и хай-тека и связан с фирменным цветом" },
          },
          {
            term: { ko: "풀스크린 메인 슬라이더", en: "Full-screen hero slider", ru: "Полноэкранный слайдер" },
            text: {
              ko: "진행 바가 있는 탭(HBM TC BONDER, micro SAW 등)으로 핵심 사업을 한눈에 보여주고, 일시정지 기능 제공",
              en: "Tabs with progress bars (HBM TC BONDER, micro SAW…) show the core business at a glance, with a pause button",
              ru: "Вкладки с прогресс-барами (HBM TC BONDER, micro SAW…) сразу показывают основной бизнес; есть кнопка паузы",
            },
          },
          {
            term: { ko: "솔루션 섹션", en: "Solutions section", ru: "Раздел решений" },
            text: {
              ko: "HBM 본딩 · 어드밴스드 패키징 · 후공정 자동화 3가지 사업 영역을 카드로 구성해 고객이 필요한 솔루션을 바로 찾도록 설계",
              en: "Three business areas (HBM bonding, advanced packaging, back-end automation) as cards, so customers find their solution right away",
              ru: "Три направления (HBM-бондинг, передовая упаковка, автоматизация back-end) в виде карточек — клиент сразу находит своё решение",
            },
          },
          {
            term: { ko: "제품라인업 페이지", en: "Product line-up page", ru: "Страница продуктовой линейки" },
            text: {
              ko: "카테고리 탭 + 카드 그리드, 모델 수 표시로 전체 라인업을 빠르게 비교·탐색",
              en: "Category tabs, a card grid and model counts make the whole line-up quick to compare and browse",
              ru: "Вкладки категорий, сетка карточек и число моделей помогают быстро просмотреть и сравнить всю линейку",
            },
          },
          {
            term: { ko: "이미지", en: "Imagery", ru: "Изображения" },
            text: { ko: "Figma AI로 제작한 하이테크 비주얼로 통일감 있는 무드 연출", en: "High-tech visuals made with Figma AI keep the mood consistent", ru: "Хай-тек визуалы, сделанные в Figma AI, держат единое настроение" },
            why: {
              ko: "기존 사이트에는 제품 사진 외에 쓸 수 있는 이미지가 거의 없어서, 필요한 장면만 최소한으로 생성해 톤을 맞춤",
              en: "The old site had almost no images besides product shots, so I generated only the scenes I needed, keeping one tone",
              ru: "На старом сайте почти не было изображений, кроме фото продуктов, поэтому я сгенерировала только нужные сцены в едином тоне",
            },
          },
        ],
      },
      {
        title: { ko: "AI A/S 센터 캐릭터", en: "AI A/S centre character", ru: "ИИ-персонаж сервисного центра" },
        text: {
          ko: "한미반도체는 24시간 365일 상담과 기술 지원을 강조합니다. 딱딱하게 느껴질 수 있는 이 서비스를 친근하게 전달하기 위해, 기존의 로봇 캐릭터 대신 더 현대적인 A/S 엔지니어 캐릭터를 새로 기획했습니다.",
          en: "Hanmi stresses 24/7 consulting and technical support. To make that service feel friendlier, I replaced their old robot character with a more modern A/S engineer.",
          ru: "Hanmi делает акцент на круглосуточных консультациях и техподдержке. Чтобы сервис ощущался дружелюбнее, я заменила их старого робота на более современного инженера сервисной службы.",
        },
      },
      {
        title: { ko: "가장 어려웠던 점", en: "The hardest part", ru: "Самое сложное" },
        text: {
          ko: "콘텐츠가 거의 없는 상태에서 콘텐츠를 만드는 것. 제품 사진 외에는 자료가 없어서 페이지 구성과 문구를 직접 기획하고, 의미 없는 AI 생성은 최소한으로 줄였습니다.",
          en: "Making content out of almost nothing. Apart from product photos there was no material, so I planned the pages and copy myself and kept meaningless AI generation to a minimum.",
          ru: "Сделать контент почти из ничего. Кроме фото продуктов материалов не было, поэтому страницы и тексты я продумала сама, а бессмысленную ИИ-генерацию свела к минимуму.",
        },
      },
    ],
  },
  cubeadmin: {
    title: "Cube Clinic Admin",
    titleEn: { ko: "큐브성형외과 · 관리자 페이지", en: "Cube Plastic Surgery · admin" },
    period: { ko: "2026.12", en: "2026.12" },
    tools: ["HTML", "CSS", "JavaScript"],
    story: [
      {
        title: { ko: "컨셉", en: "Concept" },
        text: {
          ko: "큐브성형외과 홈페이지에서 들어온 상담 예약을 병원 직원이 관리하는 화면입니다. 홈페이지와 같은 색과 글꼴을 쓰되, 매일 오래 보는 화면이라 장식은 줄이고 정보는 표와 숫자로 정리했습니다.",
          en: "The screens where clinic staff handle the consultation bookings made on the Cube website. They use the website’s colours and type, but as staff look at them all day, decoration gives way to tables and numbers.",
        },
      },
      {
        title: { ko: "예약 관리", en: "Bookings" },
        text: {
          ko: "하루 예약을 시간순 표로 보여주고, 상태별로 걸러 보거나 이름·연락처·시술로 찾을 수 있습니다. 예약을 고르면 오른쪽에 연락처와 인증 여부, 동의 항목, 메모가 열리고, 그 상태에 맞는 버튼만 보입니다. 확인 대기는 확정·일정 변경·취소, 취소 요청은 승인·유지입니다.",
          en: "A day’s bookings in a table by time, filtered by status or searched by name, phone or treatment. Picking one opens its details on the right (phone and its check, consent, notes) with only the buttons that fit its status: confirm, move or cancel a new request; approve or keep a cancel request.",
        },
      },
      {
        title: { ko: "예약 캘린더", en: "Week calendar" },
        text: {
          ko: "한 주를 시간표로 보여주고, 수술·시술·상담은 색으로, 확인 대기는 점선으로 구분했습니다. 공휴일 휴진과 토요일 진료 종료 시간도 표시되고, 일정을 바꿀 때는 휴진일과 이미 찬 시간을 고를 수 없습니다.",
          en: "A week as a timetable: surgery, treatment and consultation by colour, requests still to confirm with a dashed outline. Public holidays and Saturday’s early close are marked, and moving a booking won’t allow a closed day or a time already taken.",
        },
      },
      {
        title: { ko: "홈페이지와 이어지는 정보", en: "Connected to the website" },
        text: {
          ko: "홈페이지 예약 폼에서 받은 정보, 즉 휴대폰 인증, 연락 방법, 해외 환자의 WhatsApp과 사이트 언어가 그대로 관리자 화면에 이어집니다. 확정이나 일정 변경을 하면 환자가 고른 방법으로 안내가 나갑니다.",
          en: "What the website’s booking form collects (the phone check, the contact method, WhatsApp and the site language for patients from abroad) carries straight into the admin. Confirming or moving a booking sends word the way the patient chose.",
        },
      },
    ],
  },
  cube: {
    title: "Cube Clinic",
    titleEn: { ko: "큐브성형외과 · 가상 브랜드 웹사이트", en: "Cube Plastic Surgery · fictional clinic website" },
    period: { ko: "2026.11", en: "2026.11" },
    tools: ["HTML", "CSS", "JavaScript", "Weavy", "Figma"],
    lighthouse: 100, // Lighthouse desktop performance on the live page (2026.12); accessibility and SEO 100, HTML with no errors
    credits: [{ label: { ko: "참고한 병원 사이트", en: "Reference clinic site" }, value: "https://www.cubeps.com/", href: "https://www.cubeps.com/" }],
    story: [
      {
        title: { ko: "컨셉", en: "Concept" },
        text: {
          ko: "성형외과를 찾는 사람이 궁금한 정보를 쉽게 확인하고, 망설임 없이 상담 예약까지 이어지도록 설계했습니다. 메뉴는 의료진, 성형 클리닉, 피부 클리닉, 자주 묻는 질문, 오시는 길 다섯 가지로 줄였고, 시술마다 소요 시간과 회복 기간, 전후 사진 창을 함께 보여줘 한 페이지에서 비교하고 카드에서 바로 예약할 수 있습니다. 사진은 모두 AI로 새로 만들었습니다.",
          en: "A site where people looking for a plastic surgery clinic find what they want to know quickly and go on to book a consultation without hesitating. The menu has just five items: doctor, surgery, skin care, FAQ and directions. Each treatment shows how long it takes, the recovery time and a before-and-after window, so treatments can be compared on one page and booked straight from their card. Every photo is newly made with AI.",
        },
      },
      {
        title: { ko: "상담 예약", en: "Booking" },
        text: {
          ko: "예약 창은 스크롤을 내리면 오른쪽 아래 버튼으로 접혀 콘텐츠를 가리지 않고, 창이 버튼 속으로 줄어드는 애니메이션으로 어디로 갔는지 바로 알 수 있습니다. 입력은 '시술·일정'과 '연락처 확인' 두 단계로 나눠 스크롤 없이 끝나고, 가장 빠른 진료일이 미리 선택되어 있습니다. 빠진 칸은 그 자리에서 바로 표시되고, 휴대폰 인증으로 잘못된 번호를 막으며, 연락받을 방법은 직접 고를 수 있습니다.",
          en: "As you scroll, the booking card folds into a button in the bottom-right corner, so it never covers the content; it shrinks into the button, so you can see where it went. The form has two steps, ‘treatment and time’ and ‘your contact’, so it fits without scrolling, and the earliest open day is already picked. A missing field is marked right where it is, a text-message code confirms the phone number, and patients choose how they want to be contacted.",
        },
      },
      {
        title: { ko: "외국인 환자", en: "Patients from abroad" },
        text: {
          ko: "한국어와 영어를 지원하고, 언어에 따라 메인 모델 사진도 바뀝니다. 해외 번호는 국가 번호를 고를 수 있고, 연락 방법에 WhatsApp이 추가됩니다.",
          en: "The site is in Korean and English, and the main model photo changes with the language. A foreign number gets a country code picker, and WhatsApp is added as a way to be contacted.",
        },
      },
      {
        title: { ko: "의료광고 규정", en: "Medical advertising rules" },
        text: {
          ko: "의료법에 맞춰 수상 경력과 효과를 보장하는 표현은 빼고, 부작용 안내와 개인정보 수집·이용 동의를 넣었습니다. 메인 사진에는 AI로 만든 가상 모델이라는 안내를 달았습니다.",
          en: "Following Korea’s Medical Service Act, awards and wording that promises results are left out, and a side-effect notice and consent to the use of personal data are included. The main photo is labelled as an AI-generated model.",
        },
      },
    ],
    links: {
      figma: "https://www.figma.com/design/IjAFYLyug2kmbARN4lkj9C/CUBE-%EC%84%B1%ED%98%95%EC%99%B8%EA%B3%BC---%EC%98%A8%EC%9C%A0%EC%B9%98%EA%B3%BC?node-id=1-2572&t=f3RU4OdXW18FoLDY-1",
    },
  },
};
