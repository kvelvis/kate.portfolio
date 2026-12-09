/* AI Lookbook — content (KO / EN / RU), clothes with ZARA links, process, lightbox, reveal on scroll */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- photos for the full-screen viewer (order = data-i in the page) ---------- */
  const PHOTOS = [
    ...["full", "front", "sofa", "squat", "hip", "arm", "hand"].map((n, i) => ({ src: `img/studio-${n}.webp`, cap: `cS${i + 1}`, set: "studioName" })),
    { src: "img/model-studio.webp", cap: "mdStudio", set: "studioName" },
    ...["back", "cross", "rear", "floor", "full"].map((n, i) => ({ src: `img/stripes-${n}.webp`, cap: `cX${i + 1}`, set: "stripesName" })),
  ];

  /* ---------- the clothes: real ZARA pieces (links go to zara.com/kr) ---------- */
  const WEAR = {
    "studio": [
      {
        "k": "polo",
        "imgs": [
          "img/zara-top.webp"
        ],
        "url": "https://www.zara.com/kr/ko/%EB%A6%AC%EB%B8%8C-%EB%8B%88%ED%8A%B8-%ED%8F%B4%EB%A1%9C%EC%85%94%EC%B8%A0-p08779748.html?v1=612283271",
        "name": {
          "ko": "리브 니트 폴로셔츠",
          "en": "Rib knit polo shirt",
          "ru": "Поло в рубчик"
        }
      },
      {
        "k": "trousers",
        "imgs": [
          "img/zara-trousers-front.webp",
          "img/zara-trousers-back.webp"
        ],
        "url": "https://www.zara.com/kr/ko/%EB%8D%94%EB%B8%94-%ED%94%8C%EB%A6%AC%EC%B8%A0-%ED%8C%AC%EC%B8%A0-p04391552.html?v1=597241749",
        "name": {
          "ko": "더블 플리츠 팬츠",
          "en": "Double pleat trousers",
          "ru": "Брюки с двойными складками"
        }
      },
      {
        "k": "loafers",
        "imgs": [
          "img/zara-loafers.webp"
        ],
        "url": "https://www.zara.com/kr/ko/%EC%86%8C%ED%94%84%ED%8A%B8-%EC%85%94%EB%A7%81-%EB%A1%9C%ED%8D%BC-p12515610.html?v1=618304368&v2=2419160",
        "name": {
          "ko": "소프트 셔링 로퍼",
          "en": "Soft shirred loafers",
          "ru": "Лоферы с мягкой сборкой"
        }
      }
    ],
    "stripes": [
      {
        "k": "tee",
        "imgs": [
          "img/zara-tee-front.webp",
          "img/zara-tee-back.webp"
        ],
        "url": "https://www.zara.com/kr/ko/%ED%8E%98%EC%9D%B4%ED%81%AC-%EB%A0%88%EC%9D%B4%EC%96%B4%EB%93%9C-%ED%97%A8%EB%A6%AC%EB%84%A5-%ED%8B%B0%EC%85%94%EC%B8%A0-p00085807.html",
        "name": {
          "ko": "페이크 레이어드 헨리넥 티셔츠",
          "en": "Faux-layered henley T-shirt",
          "ru": "Футболка-хенли с эффектом слоёв"
        }
      },
      {
        "k": "jeans",
        "imgs": [
          "img/zara-jeans-front.webp",
          "img/zara-jeans-back.webp"
        ],
        "url": "https://www.zara.com/kr/ko/%EB%AF%B8%EB%93%9C%EB%9D%BC%EC%9D%B4%EC%A6%88-%EB%B0%B0%EA%B8%B0-%ED%95%8F-%EC%8A%A4%ED%8A%B8%EB%9D%BC%EC%9D%B4%ED%94%84-trf-%EC%B2%AD%EB%B0%94%EC%A7%80-p05575216.html",
        "name": {
          "ko": "TRF 미드라이즈 배기 스트라이프 청바지",
          "en": "TRF mid-rise baggy striped jeans",
          "ru": "Джинсы TRF в полоску, baggy"
        }
      },
      {
        "k": "sneakers",
        "imgs": [
          "img/zara-sneakers.webp"
        ],
        "url": "https://www.zara.com/kr/ko/%EB%B2%A0%EC%96%B4%ED%92%8B-%EA%B0%80%EC%A3%BD-%EC%8A%A4%EB%8B%88%EC%BB%A4%EC%A6%88-p15085810.html",
        "name": {
          "ko": "베어풋 가죽 스니커즈",
          "en": "Barefoot leather sneakers",
          "ru": "Кожаные кеды barefoot"
        }
      }
    ]
  };

  /* ---------- text ---------- */
  const T = {
    ko: {
      back: "포트폴리오",
      eyebrow: "비공식 · AI로 만든 룩북",
      lead: "실제 촬영 없이 AI로 만든 스튜디오 룩북. 사진가도, 스튜디오도, 실제 모델도 없습니다. 옷은 실제 ZARA 제품이고, 나머지는 모두 생성했습니다.",
      studioName: "스튜디오",
      cS1: "전신", cS2: "정면", cS3: "소파", cS4: "쪼그려 앉기", cS5: "힙 디테일", cS6: "팔을 위로", cS7: "허리에 손",
      lookTitle: "The look", lookNote: "실제 ZARA 제품을 AI로 생성한 모델에게 입혔습니다. ZARA 캠페인이 아닙니다.",
      clothesTitle: "The clothes", clothesLead: "모든 컷의 레퍼런스가 된 실제 ZARA 제품입니다. AI는 니트의 짜임, 팬츠의 체크, 핏을 그대로 유지해야 했습니다.",
      clothesCredit: "제품 사진 © ZARA, 레퍼런스로만 사용했습니다.",
      view: "ZARA에서 보기",
      mdTitle: "The model", mdLead: "실존 인물이 아닌 AI로 생성한 모델입니다. 4앵글 시트로 얼굴, 헤어, 체형을 모든 컷에서 같게 유지했습니다.", mdStudio: "모델 · 4앵글",
      moreTitle: "More shoots", moreLead: "같은 워크플로우로 만든 또 하나의 룩북.",
      stripesName: "스트라이프", cX1: "뒤돌아보기", cX2: "양반다리", cX3: "뒷모습", cX4: "바닥에 앉기", cX5: "전신",
      stripesNote: "의상: ZARA 제품 사진, 레퍼런스로만 사용 — 제 디자인이 아닙니다",
      unTitle: "Unofficial project",
      disclaimer: "개인 포트폴리오 작업입니다. ZARA·Inditex의 공식 캠페인이 아니며 브랜드와 무관합니다. 의상은 실제 ZARA 제품이고, 모델과 배경·조명은 AI로 생성했습니다.",
      credits: "AI 디렉션 & 디자인 — Kate · Figma Weave · Nano Banana 2.1 · 2026",
      ovTitle: "프로젝트 개요", ovLead: "Figma Weave의 노드 기반 워크플로우로, 한 번에 생성하지 않고 단계별로 만들었습니다.",
      flowOne: "Figma Weave에서 모델, 의상 4앵글, 포즈 컷 순서로 단계마다 결과를 확인하며 만들었습니다.",
      flowTitle: "작업 과정", flowLead: "단계마다 한 가지 과제만 해결하도록 나눴습니다. 각 단계의 결과를 확인한 뒤 다음 단계로 넘어갑니다.",
      steps: [
        ["레퍼런스 정리", "모델, 의상, 포즈로 그룹을 나누고 포즈 레퍼런스를 34장에서 9장으로 추렸습니다."],
        ["모델 생성", "레퍼런스를 복사하지 않은 새로운 인물을 만들고 4앵글 시트로 고정했습니다."],
        ["룩 — 정면 기준 이미지", "의상이 제품 사진과 똑같아질 때까지 정면 이미지만 반복해서 생성했습니다."],
        ["룩 — 나머지 3앵글", "후면, 측면, 3/4는 정면 기준 이미지에서 파생해 의상이 바뀌지 않게 했습니다."],
        ["포즈 컷", "포즈마다 맞는 앵글 1~2장과 depth map, 공통 프롬프트만 연결했습니다."],
      ],
      prTitle: "프롬프트 구조", prLead: "프롬프트를 하나의 긴 글로 쓰지 않고, 역할별 블록(변수)으로 나눠 Prompt Concatenator로 합쳤습니다. 공통 블록을 한 번 고치면 모든 컷에 동시에 반영됩니다.",
      blockHead: ["블록", "내용", "적용 범위"],
      blocks: [
        ["공통 — OUTFIT LOCK", "의상의 색, 워싱, 핏, 길이를 어떤 포즈에서도 바꾸지 않기, 상의 착용 방식", "모든 포즈 컷"],
        ["공통 — 배경", "화보마다 한 장소, 사진 대신 텍스트로 지정, 불필요한 소품 없이", "모든 포즈 컷"],
        ["공통 — 조명", "화보마다 하나의 빛을 정하고 모든 컷에서 유지 (방향, 그림자, 화이트밸런스)", "모든 포즈 컷"],
        ["공통 — 표정", "긴장 없는 자연스러운 표정, 부드러운 시선", "모든 포즈 컷"],
        ["포즈별", "이미지 번호 안내 + 포즈 설명(프레이밍, 몸 방향, 손 위치, 시선)", "해당 컷만"],
        ["앵글별", "정면 / 후면 / 측면 / 3/4 지시 + 기준 이미지와 동일한 의상", "룩 4앵글"],
      ],
      principles: "작성 원칙",
      rules: [
        ["이미지 번호를 명시", "Image 1 = 착용 모델, Image 2 = 포즈 depth map, Image 3 = 하의 제품 사진."],
        ["키워드 대신 구체적 묘사", "“flash style” → “정면 직광 플래시, 벽 바로 뒤에 짙은 그림자, 차가운 화이트밸런스”."],
        ["원하지 않는 것도 적기", "계단 없음, 가방·선글라스 없음, 상의 넣어 입지 않기."],
      ],
      fixTitle: "문제 해결 과정", fixLead: "처음에는 모든 레퍼런스를 한 노드에 넣어 한 번에 생성했지만 결과가 불안정했습니다. 아래 문제를 하나씩 해결하면서 지금의 단계별 구조가 만들어졌습니다.",
      fixHead: ["문제", "원인", "해결"],
      fixes: [
        ["의상이 제품과 다르게 나옴", "한 노드에 레퍼런스 10장 이상 → 의상에 대한 모델의 주의가 분산됨", "2단계로 분리: 먼저 의상을 입히고 확인한 뒤 포즈 적용"],
        ["포즈가 1:1로 나오지 않음", "Nano Banana는 depth map을 엄격한 가이드가 아닌 참고 이미지로만 사용", "depth map + 영어 포즈 설명(프레이밍, 손 위치, 시선)을 함께 입력"],
        ["전신 컷 + 스튜디오가 너무 넓게 나옴", "프롬프트가 계단·조명·공간을 자세히 묘사, “crop follows the pose” 문구", "벽 바로 앞 클로즈 구도로 변경, 스튜디오 사진 대신 텍스트로 배경 지정"],
        ["표정이 굳어 있음", "증명사진 같은 모델 레퍼런스의 표정까지 그대로 복사", "정면 기준 이미지에서 표정을 부드럽게, 공통 프롬프트에 표정 지시 추가"],
        ["포즈 컷에서 데님이 바뀜", "앉거나 구부릴 때 모델이 데님을 새로 그림", "각 포즈 노드에 데님 제품 사진 추가 + OUTFIT LOCK 블록"],
        ["상의가 항상 넣어 입혀짐", "“허리밴드가 잘 보이게” 문구를 상의를 넣는 것으로 해석", "문구 삭제, 착용 방식을 직접 명시"],
        ["상의가 실제보다 길어짐", "“허리밴드를 덮는다” 문구, cm 수치는 기준 스케일이 없어 효과 없음", "신체 기준 길이로 지정: “골반뼈 위까지, 허리밴드 바로 위에 걸침”"],
      ],
      lnTitle: "배운 점",
      learnings: [
        ["한 단계에 한 가지 과제", "얼굴, 의상, 포즈, 배경, 조명을 한 번에 요청하면 모두 대충 나옵니다. 단계를 나누면 각 단계를 따로 확인하고 다시 생성할 수 있습니다."],
        ["기준 이미지가 품질을 결정합니다", "정면 룩이 정확하면 나머지 앵글과 포즈도 정확해집니다."],
        ["레퍼런스는 필요한 만큼만", "포즈마다 맞는 앵글 1~2장만 주었을 때 결과가 가장 안정적이었습니다."],
        ["단어 하나가 결과를 바꿉니다", "“허리밴드가 보이게”, “허리밴드를 덮게” 같은 문구가 의도와 다르게 해석되었고, 길이는 cm보다 신체 기준이 정확했습니다."],
        ["재사용 가능한 구조", "의상과 포즈만 바꾸면 같은 워크플로우로 다음 룩북을 바로 만들 수 있습니다."],
      ],
      look: "Look", open: "사진 크게 보기", close: "닫기", prev: "이전", next: "다음",
    },
    en: {
      back: "Portfolio",
      eyebrow: "Unofficial · AI-generated lookbook",
      lead: "A studio lookbook shoot created entirely with AI — no photographer, no studio, no real model. The clothes are real ZARA pieces; everything else is generated.",
      studioName: "Studio",
      cS1: "Full length", cS2: "Front", cS3: "On the sofa", cS4: "Crouching", cS5: "Hip detail", cS6: "Arm up", cS7: "Hand on the hip",
      lookTitle: "The look", lookNote: "Real ZARA products, dressed onto an AI-generated model. Not a ZARA campaign.",
      clothesTitle: "The clothes", clothesLead: "Real ZARA pieces, used as the reference for every shot. The AI had to keep the knit texture, the check of the trousers and the fit exactly the same.",
      clothesCredit: "Product photos © ZARA, shown for reference only.",
      view: "View on ZARA",
      mdTitle: "The model", mdLead: "Not a real person: generated with AI. One 4-angle sheet keeps the face, hair and body the same in every shot.", mdStudio: "The model · 4 angles",
      moreTitle: "More shoots", moreLead: "One more lookbook made with the same workflow.",
      stripesName: "Stripes", cX1: "Looking back", cX2: "Cross-legged", cX3: "From the back", cX4: "On the floor", cX5: "Full length",
      stripesNote: "Clothes: ZARA product photos, used as reference — not my design",
      unTitle: "Unofficial project",
      disclaimer: "A personal portfolio work. An AI-generated lookbook — not an official ZARA or Inditex campaign, not affiliated with or endorsed by ZARA. The clothing is real ZARA products; the model, set and light are generated with AI.",
      credits: "AI direction & design — Kate · Figma Weave · Nano Banana 2.1 · 2026",
      ovTitle: "Project overview", ovLead: "A node-based workflow in Figma Weave, built step by step instead of one big generation.",
      flowOne: "Built step by step in Figma Weave — the model, then the outfit in 4 angles, then the poses — checking every step before the next.",
      flowTitle: "How it was made", flowLead: "Each step solves exactly one problem. I checked the result of every step before moving on.",
      steps: [
        ["Organising references", "Split the canvas into model, outfit and poses, and narrowed 34 pose references down to 9."],
        ["Creating the model", "A new person, not a copy of the reference, locked in a 4-angle sheet."],
        ["Look — front reference", "Regenerated only the front view until the clothes matched the product photos."],
        ["Look — the other 3 angles", "Back, side and 3/4 were derived from the front reference, so the outfit couldn’t drift."],
        ["Pose frames", "Each pose got only 1–2 matching angles, a depth map and the shared prompt."],
      ],
      prTitle: "Prompt structure", prLead: "Not one long prompt: role-based blocks (variables) joined with a Prompt Concatenator. Fix a shared block once and every frame gets it.",
      blockHead: ["Block", "What it says", "Applies to"],
      blocks: [
        ["Shared — OUTFIT LOCK", "Never change the clothes’ colour, wash, fit or length in any pose; how the top is worn", "All pose frames"],
        ["Shared — Background", "One location per shoot, set by text instead of a photo, no extra props", "All pose frames"],
        ["Shared — Lighting", "One light per shoot, kept in every frame: direction, shadows, white balance", "All pose frames"],
        ["Shared — Expression", "Relaxed, natural expression, soft gaze", "All pose frames"],
        ["Per pose", "Which image is which + the pose: framing, body direction, hands, gaze", "That frame only"],
        ["Per angle", "Front / back / side / 3/4 + the same outfit as the reference", "The 4-angle sheet"],
      ],
      principles: "Writing principles",
      rules: [
        ["Number the images", "Image 1 = the dressed model, Image 2 = the pose depth map, Image 3 = the product photo of the bottoms."],
        ["Describe, don’t tag", "“flash style” → “direct frontal flash, a dark shadow right behind on the wall, cool white balance”."],
        ["Say what you don’t want", "No stairs, no bag or sunglasses, the top not tucked in."],
      ],
      fixTitle: "Problem solving", fixLead: "At first I put every reference into one node and generated in one go. The results were unstable; solving these problems one by one gave the workflow its step-by-step shape.",
      fixHead: ["Problem", "Cause", "Fix"],
      fixes: [
        ["The clothes didn’t match the products", "10+ references in one node: the model’s attention to the outfit was spread thin", "Two stages: dress the model and check it first, then apply poses"],
        ["Poses didn’t come out 1:1", "Nano Banana treats a depth map as a loose reference, not a strict guide", "Depth map + an English pose description (framing, hands, gaze) together"],
        ["Full-body frames with too much studio", "The prompt described stairs, lights and space in detail; “crop follows the pose”", "Close framing right in front of the wall; background set by text instead of a studio photo"],
        ["A stiff expression", "It copied the passport-photo expression of the model reference", "Softened the expression in the front reference; an expression block in the shared prompt"],
        ["The denim changed in pose frames", "Sitting or bending, the model redrew the denim", "The denim product photo in every pose node + the OUTFIT LOCK block"],
        ["The top always came out tucked in", "“Keep the waistband visible” was read as “tuck the top in”", "Removed the phrase and stated how the top is worn"],
        ["The top came out longer than the real one", "“Covers the waistband”; centimetres don’t work without a scale", "Length relative to the body: “to the hip bones, resting just above the waistband”"],
      ],
      lnTitle: "What I learned",
      learnings: [
        ["One task per step", "Ask for the face, outfit, pose, background and light at once and you get all of them half right. Separate steps can be checked and regenerated on their own."],
        ["The reference sets the quality", "When the front look is exact, the other angles and poses follow."],
        ["Only the references you need", "Results were most stable when each pose got just the 1–2 angles that fit it."],
        ["One word changes the result", "“Keep the waistband visible” and “covers the waistband” were read differently from what I meant; body landmarks beat centimetres."],
        ["A reusable structure", "Swap the clothes and poses, and the same workflow makes the next lookbook."],
      ],
      look: "Look", open: "Open photo", close: "Close", prev: "Previous", next: "Next",
    },
    ru: {
      back: "Портфолио",
      eyebrow: "Неофициально · лукбук, созданный ИИ",
      lead: "Студийная съёмка для лукбука, полностью сделанная ИИ: без фотографа, без студии, без настоящей модели. Одежда — реальные вещи ZARA, всё остальное сгенерировано.",
      studioName: "Студия",
      cS1: "В полный рост", cS2: "Анфас", cS3: "На диване", cS4: "На корточках", cS5: "Деталь бедра", cS6: "Рука вверх", cS7: "Рука на талии",
      lookTitle: "The look", lookNote: "Реальные вещи ZARA на модели, сгенерированной ИИ. Это не кампания ZARA.",
      clothesTitle: "The clothes", clothesLead: "Реальные вещи ZARA — референс для каждого кадра. ИИ должен был точно сохранить фактуру трикотажа, клетку брюк и посадку.",
      clothesCredit: "Фото товаров © ZARA, только как референс.",
      view: "Открыть на ZARA",
      mdTitle: "The model", mdLead: "Не реальный человек, а генерация ИИ. Лист из 4 ракурсов держит лицо, волосы и фигуру одинаковыми во всех кадрах.", mdStudio: "Модель · 4 ракурса",
      moreTitle: "More shoots", moreLead: "Ещё один лукбук, сделанный по той же схеме.",
      stripesName: "Полоски", cX1: "Оглядывается", cX2: "Сидя по-турецки", cX3: "Спиной", cX4: "На полу", cX5: "В полный рост",
      stripesNote: "Одежда: фото товаров ZARA, только как референс — это не мой дизайн",
      unTitle: "Unofficial project",
      disclaimer: "Личная работа для портфолио. Лукбук, созданный ИИ, — не официальная кампания ZARA или Inditex, не связан с ZARA и не одобрен ею. Одежда — реальные вещи ZARA; модель, фон и свет сгенерированы ИИ.",
      credits: "ИИ-режиссура и дизайн — Kate · Figma Weave · Nano Banana 2.1 · 2026",
      ovTitle: "О проекте", ovLead: "Нодовый процесс в Figma Weave: не одна большая генерация, а работа по шагам.",
      flowOne: "Сделано по шагам в Figma Weave — модель, затем образ в 4 ракурсах, затем позы — с проверкой каждого шага.",
      flowTitle: "Как я это делала", flowLead: "Каждый шаг решает одну задачу. Результат каждого шага я проверяла, прежде чем идти дальше.",
      steps: [
        ["Референсы", "Разделила холст на модель, одежду и позы и сократила референсы поз с 34 до 9."],
        ["Модель", "Новый человек, а не копия референса, закреплённый листом из 4 ракурсов."],
        ["Образ — эталон анфас", "Перегенерировала только анфас, пока одежда не совпала с фото товаров."],
        ["Образ — ещё 3 ракурса", "Спина, профиль и 3/4 выводились из эталона, чтобы одежда не менялась."],
        ["Кадры с позами", "Каждой позе — только 1–2 подходящих ракурса, depth map и общий промпт."],
      ],
      prTitle: "Структура промпта", prLead: "Не один длинный текст, а блоки-переменные по ролям, собранные через Prompt Concatenator. Поправила общий блок один раз — изменение попало во все кадры.",
      blockHead: ["Блок", "Содержание", "Где действует"],
      blocks: [
        ["Общий — OUTFIT LOCK", "Не менять цвет, варку, посадку и длину одежды ни в одной позе; как носится верх", "Все кадры с позами"],
        ["Общий — Фон", "Одна локация на съёмку, задаётся текстом, а не фото, без лишнего реквизита", "Все кадры с позами"],
        ["Общий — Свет", "Один свет на съёмку, одинаковый во всех кадрах: направление, тени, баланс белого", "Все кадры с позами"],
        ["Общий — Выражение лица", "Расслабленное, естественное, мягкий взгляд", "Все кадры с позами"],
        ["По позе", "Какое изображение за что отвечает + поза: кадрирование, разворот, руки, взгляд", "Только этот кадр"],
        ["По ракурсу", "Анфас / спина / профиль / 3/4 + та же одежда, что на эталоне", "Лист из 4 ракурсов"],
      ],
      principles: "Правила написания",
      rules: [
        ["Нумеровать изображения", "Image 1 = модель в одежде, Image 2 = depth map позы, Image 3 = фото низа."],
        ["Описывать, а не перечислять теги", "«flash style» → «прямая фронтальная вспышка, тёмная тень сразу за моделью на стене, холодный баланс белого»."],
        ["Писать, чего не нужно", "Без лестниц, без сумки и очков, верх не заправлять."],
      ],
      fixTitle: "Как решались проблемы", fixLead: "Сначала я клала все референсы в одну ноду и генерировала за раз. Результат был нестабильным; решая проблемы по одной, я пришла к нынешней пошаговой схеме.",
      fixHead: ["Проблема", "Причина", "Решение"],
      fixes: [
        ["Одежда не совпадала с товаром", "10+ референсов в одной ноде: внимание модели к одежде рассеивалось", "Два этапа: сначала одеть и проверить, потом ставить позы"],
        ["Позы получались не 1:1", "Nano Banana воспринимает depth map как подсказку, а не жёсткий шаблон", "Depth map + описание позы на английском (кадр, руки, взгляд) вместе"],
        ["Кадры в полный рост и слишком много студии", "Промпт подробно описывал лестницы, свет и пространство; фраза «crop follows the pose»", "Близкий кадр прямо у стены; фон задаётся текстом, а не фото студии"],
        ["Застывшее лицо", "Копировалось выражение с референса, похожего на фото на документы", "Смягчила выражение на эталоне анфас; блок про лицо в общем промпте"],
        ["Деним менялся в кадрах с позами", "Сидя или наклоняясь, модель перерисовывала деним", "Фото денима в каждой ноде позы + блок OUTFIT LOCK"],
        ["Верх всегда оказывался заправлен", "«Чтобы был виден пояс» понималось как «заправь верх»", "Убрала фразу и прямо написала, как носится верх"],
        ["Верх получался длиннее настоящего", "Фраза «закрывает пояс»; сантиметры не работают без масштаба", "Длина через тело: «до тазовых косточек, прямо над поясом»"],
      ],
      lnTitle: "Что я поняла",
      learnings: [
        ["Один шаг — одна задача", "Если просить лицо, одежду, позу, фон и свет сразу, всё получится наполовину. Отдельные шаги можно проверить и перегенерировать по отдельности."],
        ["Эталон определяет качество", "Если образ анфас точный, остальные ракурсы и позы тоже получаются точными."],
        ["Референсов — сколько нужно", "Стабильнее всего выходило, когда каждой позе давала только 1–2 подходящих ракурса."],
        ["Одно слово меняет результат", "«Чтобы был виден пояс» и «закрывает пояс» понимались не так, как я имела в виду; ориентиры на теле точнее сантиметров."],
        ["Схему можно переиспользовать", "Меняешь одежду и позы — и тот же процесс делает следующий лукбук."],
      ],
      look: "Look", close: "Закрыть", prev: "Назад", next: "Вперёд",
    },
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = [fromUrl, read("lang"), (navigator.language || "").slice(0, 2), "en"].find((l) => l && l !== "ru" && T[l]); // Korean and English only
  const $ = (id) => document.getElementById(id);
  const lb = $("lb");

  function render(l) {
    const t = T[l];
    const go = (o) => `href="${o.url}" target="_blank" rel="noopener noreferrer" data-go="Lookbook · ZARA: ${esc(o.name.ko)}"`;
    // The look: names with links
    $("steps").innerHTML = t.steps.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("");
    $("lookList").innerHTML = WEAR.studio.map((o) => `<li><a ${go(o)}>ZARA · ${esc(o.name[l])} <span aria-hidden="true">↗</span></a></li>`).join("");
    // The clothes: product photos (front of each piece, plus the back of the trousers)
    const tiles = [];
    WEAR.studio.forEach((o) => o.imgs.forEach((src, i) => tiles.push(`
      <li><a class="prod" ${go(o)}><img loading="lazy" decoding="async" src="${src}" width="600" height="900" alt="ZARA ${esc(o.name[l])}${i ? " · back" : ""}"></a>
        <p>${esc(o.name[l])}${i ? ` <span>· ${l === "ko" ? "뒤" : l === "ru" ? "сзади" : "back"}</span>` : ""}</p></li>`)));
    $("prods").innerHTML = tiles.join("");
    // second shoot: tiny thumbnails, each a link
    $("stripesWear").innerHTML = WEAR.stripes.map((o) => o.imgs.map((src) => `<a class="thumb" ${go(o)} title="ZARA · ${esc(o.name[l])}"><img loading="lazy" decoding="async" src="${src}" width="600" height="900" alt="ZARA ${esc(o.name[l])}"></a>`).join("")).join("");
  }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-t]").forEach((el) => { const v = T[l][el.dataset.t]; if (typeof v === "string") el.innerHTML = v; });
    document.querySelectorAll(".bar__lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    render(l);
    document.querySelectorAll(".shot[data-i]").forEach((b) => b.setAttribute("aria-label", T[l].open));
    lb.querySelector(".lb__close").ariaLabel = T[l].close;
    lb.querySelector(".lb__prev").ariaLabel = T[l].prev;
    lb.querySelector(".lb__next").ariaLabel = T[l].next;
  }
  document.querySelectorAll(".bar__lang button").forEach((b) =>
    b.addEventListener("click", () => { write("lang", b.dataset.lang); write("lang-choice", b.dataset.lang); applyLang(b.dataset.lang); }),
  );

  /* ---------- lightbox ---------- */
  const lbImg = lb.querySelector(".lb__img");
  const lbCap = lb.querySelector(".lb__cap");
  let cur = 0;
  let opener = null;
  const capOf = (p) => `${T[lang][p.set]} · ${T[lang][p.cap]}`;
  function show(i) {
    cur = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[cur];
    lbImg.src = p.src;
    lbImg.alt = capOf(p);
    lbCap.textContent = `${String(cur + 1).padStart(2, "0")} / ${String(PHOTOS.length).padStart(2, "0")} · ${capOf(p)}`;
    new Image().src = PHOTOS[(cur + 1) % PHOTOS.length].src;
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

  /* ---------- reveal on scroll ---------- */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("in"));
})();
