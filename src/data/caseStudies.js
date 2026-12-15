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
        title: { ko: "맡은 일", en: "What I did", ru: "Что я делала" },
        items: [
          { term: { ko: "기획", en: "Planning", ru: "Идея" }, text: { ko: "캠페인 콘셉트, 핵심 메시지와 슬로건", en: "Campaign concept, key message and slogans", ru: "Концепция кампании, ключевое сообщение и слоганы" } },
          { term: { ko: "아트 디렉션", en: "Art direction", ru: "Арт-дирекшн" }, text: { ko: "AI 비주얼 생성·보정, 비주얼 톤 설정", en: "Generating and retouching AI visuals, setting the visual tone", ru: "Генерация и ретушь ИИ-визуалов, визуальный тон" } },
          { term: { ko: "디자인", en: "Design", ru: "Дизайн" }, text: { ko: "상세페이지·랜딩, 마켓플레이스 카드, SNS 영상·스토리 키트, 오프라인 포토존(3D 렌더), 인쇄물", en: "Product and landing pages, marketplace cards, social video and story kit, an in-store photo zone (3D render), print", ru: "Лендинг и страница товара, карточки маркетплейсов, видео и сторис-кит для соцсетей, фотозона в магазине (3D-рендер), полиграфия" } },
        ],
      },
      {
        title: { ko: "콘셉트", en: "Concept", ru: "Концепция" },
        text: {
          ko: "한 방울의 세럼이 작은 태양이 된다. 아직 많이 알려지지 않은 제품을 골라, 러시아 시장(Ozon·Wildberries, VK·Yandex 광고)의 규칙에 맞춰 처음부터 이미지를 만들었습니다.",
          en: "A drop of serum becomes a small sun. I picked a product that is not well known yet and built its image from scratch, following the rules of the Russian market (Ozon and Wildberries, VK and Yandex ads).",
          ru: "Капля сыворотки становится маленьким солнцем. Я выбрала ещё малоизвестный продукт и построила его образ с нуля по правилам российского рынка (Ozon и Wildberries, реклама VK и Яндекса).",
        },
      },
      {
        title: { ko: "안내", en: "Note", ru: "Примечание" },
        text: {
          ko: "AXIS-Y와 무관한 포트폴리오용 비공식 콘셉트입니다. 비주얼은 AI로 생성하고 Figma에서 보정했으며, 카드 예시의 공식 제품 이미지는 블러 처리했습니다.",
          en: "An unofficial portfolio concept, not affiliated with AXIS-Y. The visuals are AI-generated and retouched in Figma; official product images in the card examples are blurred.",
          ru: "Неофициальный концепт для портфолио, не связан с AXIS-Y. Визуалы сгенерированы ИИ и доработаны в Figma; официальные фото продукта в примерах карточек размыты.",
        },
      },
    ],
    links: {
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
        title: { ko: "목표", en: "Goal", ru: "Цель" },
        text: {
          ko: "실제 촬영 없이 AI로 만든 룩북 화보: 메인 스튜디오 화보와 스트라이프 화보. 모델도 AI로 생성했습니다. 목표는 모든 컷에서 같은 모델, 같은 의상, 같은 조명을 유지하는 것이었습니다.",
          en: "Lookbook shoots made with AI and no real photo session: the main studio shoot and a second, striped look; the model is AI-generated too. The goal: the same model, outfit and light in every frame.",
          ru: "Съёмки для лукбука, сделанные ИИ без настоящей фотосессии: главная, в студии, и вторая, в полоску; модель тоже сгенерирована. Цель — та же модель, одежда и свет во всех кадрах.",
        },
      },
      {
        title: { ko: "의상", en: "Clothes", ru: "Одежда" },
        text: {
          ko: "스튜디오: ZARA 리브 니트 폴로셔츠, 더블 플리츠 팬츠, 소프트 셔링 로퍼. 스트라이프: 페이크 레이어드 헨리넥 티셔츠, TRF 스트라이프 청바지, 베어풋 가죽 스니커즈. 링크는 룩북 페이지에 있습니다.",
          en: "Studio: a ZARA rib-knit polo shirt, double-pleated trousers and soft shirred loafers. Stripes: a faux-layered henley T-shirt, TRF striped jeans and barefoot leather sneakers. Links are on the lookbook page.",
          ru: "Студия: поло ZARA в рубчик, брюки с двойными складками и лоферы с мягкой сборкой. Полоски: футболка-хенли с эффектом слоёв, джинсы TRF в полоску и кожаные кеды barefoot. Ссылки — на странице лукбука.",
        },
      },
      {
        title: { ko: "안내", en: "Note", ru: "Примечание" },
        text: {
          ko: "ZARA와 무관한 비공식 컨셉 작업입니다. 옷은 실제 ZARA 제품이며, 모델은 AI로 생성된 가상 인물입니다.",
          en: "Unofficial concept, not affiliated with Zara. The clothes are real Zara pieces; the model is AI-generated and is not a real person.",
          ru: "Неофициальный концепт, не связан с Zara. Одежда — реальные вещи Zara; модель сгенерирована ИИ и не существует.",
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
        title: { ko: "출발점", en: "Starting point", ru: "С чего началось" },
        text: {
          ko: "SIYAZU는 플랫폼에서 인기 있는 패션 브랜드지만, 자사몰은 모바일 위주로 만들어져 PC에서 쇼핑하기 불편했습니다. 아이콘과 영문·국문이 섞인 메뉴, 브랜드 무드와 맞지 않는 ‘○○명이 주문 중’ 팝업, 품번이 섞인 상품명, 필터가 전혀 없는 목록이 가장 큰 문제였습니다.",
          en: "SIYAZU is a popular fashion brand on the marketplaces, but its own store was built mainly for mobile and was awkward to shop on a computer. The biggest problems: a menu of icons mixing English and Korean, “○○ people are ordering” pop-ups that clashed with the minimal mood, product names cluttered with codes, and no filters at all.",
          ru: "SIYAZU — популярный бренд одежды на маркетплейсах, но его собственный магазин сделан в основном под телефон, и с компьютера покупать неудобно. Главные проблемы: меню из иконок вперемешку на английском и корейском, всплывающие «○○ человек сейчас заказывают», которые спорят с минималистичным стилем, артикулы в названиях товаров и полное отсутствие фильтров.",
        },
      },
      {
        title: { ko: "리디자인", en: "The redesign", ru: "Что я сделала" },
        text: {
          ko: "첫 화면에서는 로고 글자 안으로 캠페인 영상이 흐르고, 메뉴는 신상품·쇼핑·브랜드·저널 네 개로 정리했습니다. 필터·정렬과 퀵뷰로 옷을 빠르게 찾고 비교할 수 있게 했고, 사이즈 추천, 재입고 알림, 비회원 주문, 배송 조회와 교환·반품, 마이페이지까지 실제 쇼핑몰처럼 주문의 처음부터 끝까지 동작합니다. 브랜드다운 미니멀함은 지키면서, 무엇보다 편하게 쇼핑할 수 있는 사이트를 목표로 했습니다.",
          en: "The first screen plays the campaign film inside the logo letters, and the menu is down to four Korean items. Filters, sorting and quick view make it easy to find and compare clothes, and the whole order works like a real store: size advice, restock alerts, guest checkout, delivery tracking, exchanges and returns, and an account page. The aim was to keep the brand’s minimal look while making shopping easy first of all.",
          ru: "На первом экране кампанийное видео идёт внутри букв логотипа, а меню сокращено до четырёх пунктов на корейском. Фильтры, сортировка и быстрый просмотр помогают быстро найти и сравнить вещи, а весь путь заказа работает как в настоящем магазине: подбор размера, уведомление о поступлении, заказ без регистрации, отслеживание доставки, обмен и возврат, личный кабинет. Цель — сохранить минимализм бренда, но в первую очередь сделать покупки удобными.",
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
  cube: {
    title: "Cube Clinic",
    titleEn: { ko: "큐브성형외과 · 가상 브랜드 웹사이트", en: "Cube Plastic Surgery · fictional clinic website", ru: "Cube Plastic Surgery · сайт вымышленной клиники" },
    period: { ko: "2026.11", en: "2026.11" },
    tools: ["HTML", "CSS", "JavaScript", "Weavy", "Figma"],
    lighthouse: 100, // Lighthouse desktop performance on the live page (2026.12); accessibility and SEO 100, HTML with no errors
    credits: [{ label: { ko: "참고한 병원 사이트", en: "Reference clinic site", ru: "Сайт клиники-референса" }, value: "https://www.cubeps.com/", href: "https://www.cubeps.com/" }],
    story: [
      {
        title: { ko: "컨셉", en: "Concept", ru: "Концепция" },
        text: {
          ko: "가상의 성형외과 웹사이트입니다. 구직 중에 성형외과 웹디자인 채용이 특히 많아서, 이 분야에서 실제로 필요한 사이트를 만들어 보고 싶었습니다. 실제 병원 사이트의 구조를 참고했고, 사진은 모두 AI로 새로 만들었습니다.",
          en: "A website for a fictional plastic surgery clinic. While job hunting I saw many web design openings at clinics, so I wanted to build the kind of site that field actually needs. The structure follows a real clinic site; every photo was remade with AI.",
          ru: "Сайт вымышленной клиники пластической хирургии. Пока я искала работу, видела много вакансий веб-дизайнера в клиниках и захотела сделать именно такой сайт, какой нужен этой сфере. Структура повторяет сайт настоящей клиники, все фото пересозданы с помощью ИИ.",
        },
      },
      {
        title: { ko: "집중한 점", en: "What I focused on", ru: "На чём я сосредоточилась" },
        text: {
          ko: "편하고 예쁜 사이트, 그리고 무엇보다 방문자가 바로 무엇을 할 수 있는지 보이게 하는 것. 상담 예약과 전화 상담을 어디서든 바로 할 수 있게 배치했습니다.",
          en: "A comfortable, good-looking site where visitors see right away what they can do. Booking a consultation or calling is always one step away.",
          ru: "Удобный и красивый сайт, где посетитель сразу понимает, что можно сделать. Записаться на консультацию или позвонить — всегда в один шаг.",
        },
      },
      {
        title: { ko: "디자인 시스템", en: "Design system", ru: "Дизайн-система" },
        text: {
          ko: "완성된 사이트를 Figma로 옮겨 토큰·컴포넌트로 정리했습니다. 색·글꼴·모서리를 Brand 모드로 묶어, 같은 구조와 컴포넌트에 모드만 바꿔 가상의 치과(온유치과) 사이트도 만들었습니다.",
          en: "I moved the finished site into Figma and organised it as tokens and components. Colour, type and corner radius live in a Brand mode, so the same structure and components also make a fictional dental clinic (ONYU) by switching the mode.",
          ru: "Готовый сайт я перенесла в Figma и разложила на токены и компоненты. Цвета, шрифты и радиусы собраны в режим Brand: на тех же компонентах, просто сменив режим, получился сайт вымышленной стоматологии (ONYU).",
        },
      },
    ],
    links: {
      figma: "https://www.figma.com/design/IjAFYLyug2kmbARN4lkj9C/CUBE-%EC%84%B1%ED%98%95%EC%99%B8%EA%B3%BC---%EC%98%A8%EC%9C%A0%EC%B9%98%EA%B3%BC?node-id=1-2572&t=f3RU4OdXW18FoLDY-1",
    },
  },
};
