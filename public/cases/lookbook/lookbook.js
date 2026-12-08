/* AI Lookbook — content (KO / EN / RU), outfit, process sections, lightbox, reveal on scroll */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- photos for the full-screen viewer (order = data-i in the page) ---------- */
  const PHOTOS = [
    ...["full", "front", "sofa", "squat", "hip", "arm", "hand"].map((n, i) => ({ src: `img/studio-${n}.webp`, cap: `cS${i + 1}`, set: "studioName" })),
    ...["sit", "front", "back", "hands", "profile", "walk"].map((n, i) => ({ src: `img/beach-${n}.webp`, cap: `cB${i + 1}`, set: "beachName" })),
    { src: "img/model-studio.webp", cap: "mdStudio", set: "mdTitle" },
    { src: "img/model-beach.webp", cap: "mdBeach", set: "mdTitle" },
    { src: "img/beach-sit2.webp", cap: "cB1", set: "beachName" },
  ];

  /* ---------- the clothes: real Zara pieces (links go to zara.com/kr) ---------- */
  const WEAR = {
    wearStudio: [
      { imgs: ["img/zara-top.webp"], w: 529, h: 792, ko: "리브 니트 폴로셔츠", url: "https://www.zara.com/kr/ko/%EB%A6%AC%EB%B8%8C-%EB%8B%88%ED%8A%B8-%ED%8F%B4%EB%A1%9C%EC%85%94%EC%B8%A0-p08779748.html?v1=612283271", key: "top" },
      { imgs: ["img/zara-trousers-front.webp", "img/zara-trousers-back.webp"], w: 529, h: 785, ko: "더블 플리츠 팬츠", url: "https://www.zara.com/kr/ko/%EB%8D%94%EB%B8%94-%ED%94%8C%EB%A6%AC%EC%B8%A0-%ED%8C%AC%EC%B8%A0-p04391552.html?v1=597241749", key: "pants" },
    ],
    wearBeach: [
      { imgs: ["img/zara-halter.webp"], w: 600, h: 900, ko: "하트 네크라인 홀터넥 탑", url: "https://www.zara.com/kr/ko/%ED%95%98%ED%8A%B8-%EB%84%A4%ED%81%AC%EB%9D%BC%EC%9D%B8-%ED%99%80%ED%84%B0%EB%84%A5-%ED%83%91-p04772023.html", key: "top" },
      { imgs: ["img/zara-shorts-front.webp", "img/zara-shorts-back.webp"], w: 600, h: 900, ko: "TRF 미드라이즈 레귤러 데님 버뮤다 팬츠", url: "https://www.zara.com/kr/ko/trf-%EB%AF%B8%EB%93%9C%EB%9D%BC%EC%9D%B4%EC%A6%88-%EB%A0%88%EA%B7%A4%EB%9F%AC-%EB%8D%B0%EB%8B%98-%EB%B2%84%EB%AE%A4%EB%8B%A4-%ED%8C%AC%EC%B8%A0-p01934005.html", key: "shorts" },
    ],
  };

  /* ---------- text ---------- */
  const T = {
    ko: {
      back: "포트폴리오", wip: "작업 중", eyebrow: "패션 룩북 · AI 촬영",
      lead: "실제 촬영 없이 AI로 만든 두 개의 룩북 화보, 스튜디오와 해변. 모델도 AI로 생성했고, 옷은 실제 ZARA 제품입니다.",
      fShoots: "화보", shootsVal: "스튜디오 · 해변",
      fTools: "도구", fModel: "이미지 모델", fClothes: "의상", fYear: "연도",
      statement: "목표는 멋진 한 장이 아니라 <em>모든 컷</em>에서 같은 모델, 같은 의상, 같은 헤어, 같은 조명을 유지하는 것이었습니다.",
      mdTitle: "모델", mdLead: "실존 인물이 아닌 AI로 생성한 모델입니다. 촬영마다 4앵글 시트로 얼굴과 체형을 먼저 고정했습니다.",
      mdHow: [["레퍼런스", "분위기와 타입만 참고, 사진을 그대로 복사하지 않음"], ["새로운 인물", "에이전시 캐스팅 카드처럼 정면, 무지 배경"], ["4앵글 시트", "정면 · 측면 · 후면 · 3/4, 모든 컷의 기준이 됨"]],
      mdStudio: "스튜디오 모델 · 4앵글", mdBeach: "해변 모델 · 4앵글",
      shoot1: "화보 1", shoot2: "화보 2", studioName: "스튜디오", beachName: "해변",
      studioConcept: "흰 벽 스튜디오, 부드러운 빛. 네이비 리브 니트와 체크 팬츠.",
      beachConcept: "모래사장과 나무 선착장, 해 질 녘 따뜻한 빛. 핑크 홀터넥 탑과 데님 쇼츠.",
      cS1: "전신", cS2: "정면", cS3: "소파", cS4: "쪼그려 앉기", cS5: "힙 디테일", cS6: "팔을 위로", cS7: "허리에 손",
      cB1: "모래 위에 앉기", cB2: "정면 디테일", cB3: "뒷모습", cB4: "머리 뒤로 손", cB5: "옆모습 디테일", cB6: "모래 위를 걷기",
      wearTitle: "입은 옷 · 실제 ZARA 제품",
      outfitNote: "제품 사진 © ZARA. 입력 레퍼런스로만 사용했습니다.",
      top: "상의", pants: "팬츠 · 앞과 뒤", shorts: "데님 쇼츠 · 앞과 뒤", front: "앞", backSide: "뒤", view: "ZARA에서 보기",
      
      ovTitle: "프로젝트 개요", ovLead: "Figma Weave의 노드 기반 워크플로우로, 한 번에 생성하지 않고 단계별로 만들었습니다.",
      facts: [
        ["도구", "Figma Weave (Weavy) — 노드 기반 워크플로우"],
        ["이미지 모델", "Nano Banana 2.1 (이미지 편집·생성)"],
        ["입력 자료", "모델 레퍼런스 1장, 의상 제품 사진(상의, 하의 앞·뒤), 포즈 레퍼런스(그레이스케일 depth map)"],
        ["결과물", "모델 4앵글 시트 + 의상 착용 4앵글 시트 + 포즈별 화보 컷, 화보 2개(스튜디오 6컷, 해변 6컷)"],
        ["화보", "스튜디오: 흰 벽, 부드러운 빛 · 해변: 모래사장과 선착장, 해 질 녘 빛"],
      ],
      flowTitle: "작업 과정", flowLead: "단계마다 한 가지 과제만 해결하도록 나눴습니다. 각 단계의 결과를 확인한 뒤 다음 단계로 넘어갑니다.",
      steps: [
        ["레퍼런스 정리", "캔버스를 모델, 의상, 포즈 그룹으로 나눴습니다. 포즈 레퍼런스(그레이스케일 depth map)는 34장에서 9장으로 추렸고, 각 포즈 옆에 영어 포즈 설명을 두어 언제든 복사해 쓸 수 있게 했습니다."],
        ["모델 생성", "레퍼런스 사진을 그대로 복사하지 않고, 분위기와 타입만 참고한 새로운 인물을 만들었습니다. 결과물은 에이전시 캐스팅 카드(정면 포트레이트, 무지 배경) 형태이고, 여기서 4앵글 시트를 만들었습니다."],
        ["룩 — 정면 기준 이미지", "모델에게 상의, 하의, 신발을 가상 피팅했습니다. 의상이 제품 사진과 똑같아질 때까지 이 단계만 반복했습니다. 상의 길이와 착용 방식도 여기서 고정했습니다: 골반뼈 위까지, 넣어 입지 않고 허리밴드 바로 위에 걸쳐지도록."],
        ["룩 — 나머지 3앵글", "후면, 측면, 3/4 앵글을 처음부터 생성하지 않고 정면 기준 이미지에서 파생했습니다. 후면에는 하의 뒷면 제품 사진을 추가했습니다. 이렇게 하면 앵글마다 의상이 달라지지 않습니다."],
        ["포즈 컷", "각 포즈 노드에는 그 포즈에 맞는 앵글 1~2장만 연결했습니다(정면 포즈 → 정면, 뒤돌아본 포즈 → 후면). 여기에 포즈 depth map, 하의 제품 사진, 포즈 설명, 공통 프롬프트를 더했습니다. 앉기 같은 단순한 포즈는 depth map 없이 텍스트만으로 생성했습니다."],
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
      disclaimer: "ZARA와 무관한 비공식 컨셉 작업입니다. 옷은 실제 ZARA 제품이며, 모델은 AI로 생성된 가상 인물입니다.",
      look: "Look", close: "닫기", prev: "이전", next: "다음",
    },
    en: {
      back: "Portfolio", wip: "Work in progress", eyebrow: "Fashion lookbook · AI shoot",
      lead: "Two lookbook shoots, studio and beach, made with AI and no real photo session. The model is AI-generated too; the clothes are real Zara pieces.",
      fShoots: "Shoots", shootsVal: "Studio · Beach",
      fTools: "Tools", fModel: "Image model", fClothes: "Clothes", fYear: "Year",
      statement: "The goal wasn’t one beautiful picture. It was keeping the same model, outfit, hair and light in <em>every</em> frame.",
      mdTitle: "The model", mdLead: "Not a real person: generated with AI. For each shoot, a 4-angle sheet locked the face and body first.",
      mdHow: [["Reference", "Only the mood and type, never a copy of the photo"], ["A new person", "Like an agency casting card: frontal, plain background"], ["4-angle sheet", "Front · side · back · 3/4, the base for every frame"]],
      mdStudio: "Studio model · 4 angles", mdBeach: "Beach model · 4 angles",
      shoot1: "Shoot 1", shoot2: "Shoot 2", studioName: "Studio", beachName: "Beach",
      studioConcept: "A white-wall studio and soft light. A navy rib knit and check trousers.",
      beachConcept: "Sand and a wooden pier in warm evening light. A pink halter top and denim shorts.",
      cS1: "Full length", cS2: "Front", cS3: "On the sofa", cS4: "Crouching", cS5: "Hip detail", cS6: "Arm up", cS7: "Hand on the hip",
      cB1: "Sitting on the sand", cB2: "Front detail", cB3: "From the back", cB4: "Hands behind the head", cB5: "Profile detail", cB6: "Walking on the sand",
      wearTitle: "On the model · real Zara pieces",
      top: "Top", pants: "Trousers · front and back", shorts: "Denim shorts · front and back", front: "Front", backSide: "Back", view: "View on Zara",
      outfitNote: "Product photos © Zara, used only as input references.",
      ovTitle: "Project overview", ovLead: "A node-based workflow in Figma Weave, built step by step instead of one big generation.",
      facts: [
        ["Tool", "Figma Weave (Weavy) — node-based workflow"],
        ["Image model", "Nano Banana 2.1 (image editing and generation)"],
        ["Inputs", "One model reference, product photos of the clothes (top, bottoms front and back), pose references as greyscale depth maps"],
        ["Output", "A 4-angle model sheet + a 4-angle outfit sheet + one editorial frame per pose; two shoots (6 studio frames, 6 beach frames)"],
        ["Shoots", "Studio: white wall, soft light · Beach: sand and a pier, warm evening light"],
      ],
      flowTitle: "How it was made", flowLead: "Each step solves exactly one problem. I checked the result of every step before moving on.",
      steps: [
        ["Organising references", "The canvas is split into groups: model, outfit, poses. I narrowed 34 pose references (greyscale depth maps) down to 9 and put an English pose description next to each, ready to copy."],
        ["Creating the model", "Not a copy of the reference photo: a new person who only shares its mood and type. The output is an agency casting card — a frontal portrait on a plain background — which then became the 4-angle sheet."],
        ["Look — front reference", "The model is virtually fitted in the top, bottoms and shoes. I repeated only this step until the clothes matched the product photos exactly, and fixed how the top is worn: down to the hip bones, untucked, resting just above the waistband."],
        ["Look — the other 3 angles", "Back, side and 3/4 are derived from the front reference instead of being generated from scratch; the back view also gets the product photo of the bottoms’ back. That way the outfit can’t drift between angles."],
        ["Pose frames", "Each pose node gets only the 1–2 angles that fit it (front pose → front, looking back → back), plus the pose depth map, the bottoms’ product photo, the pose description and the shared prompt. Simple poses like sitting were generated from text alone."],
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
      disclaimer: "Unofficial concept, not affiliated with or commissioned by Zara. The clothes are real Zara pieces; the model is AI-generated and is not a real person.",
      look: "Look", close: "Close", prev: "Previous", next: "Next",
    },
    ru: {
      back: "Портфолио", wip: "В процессе", eyebrow: "Модный лукбук · ИИ-съёмка",
      lead: "Две съёмки для лукбука, в студии и на пляже, сделанные ИИ без настоящей фотосессии. Модель тоже сгенерирована, а одежда — реальные вещи Zara.",
      fShoots: "Съёмки", shootsVal: "Студия · Пляж",
      fTools: "Инструмент", fModel: "Модель", fClothes: "Одежда", fYear: "Год",
      statement: "Цель была не в одном красивом кадре, а в том, чтобы во <em>всех</em> кадрах сохранить ту же модель, одежду, причёску и свет.",
      mdTitle: "Модель", mdLead: "Не реальный человек, а генерация ИИ. Для каждой съёмки я сначала закрепила лицо и фигуру листом из 4 ракурсов.",
      mdHow: [["Референс", "Только настроение и типаж, без копирования фото"], ["Новый человек", "Как кастинг-карта агентства: анфас, чистый фон"], ["Лист из 4 ракурсов", "Анфас · профиль · спина · 3/4 — основа для всех кадров"]],
      mdStudio: "Модель для студии · 4 ракурса", mdBeach: "Модель для пляжа · 4 ракурса",
      shoot1: "Съёмка 1", shoot2: "Съёмка 2", studioName: "Студия", beachName: "Пляж",
      studioConcept: "Студия с белой стеной и мягким светом. Тёмно-синий трикотаж в рубчик и брюки в клетку.",
      beachConcept: "Песок и деревянный причал в тёплом вечернем свете. Розовый топ с халтером и джинсовые шорты.",
      cS1: "В полный рост", cS2: "Анфас", cS3: "На диване", cS4: "На корточках", cS5: "Деталь бедра", cS6: "Рука вверх", cS7: "Рука на талии",
      cB1: "Сидя на песке", cB2: "Анфас, деталь", cB3: "Спиной", cB4: "Руки за головой", cB5: "Профиль, деталь", cB6: "Идёт по песку",
      wearTitle: "Что на модели · реальные вещи Zara",
      top: "Верх", pants: "Брюки · перед и спина", shorts: "Джинсовые шорты · перед и спина", front: "Перед", backSide: "Спина", view: "Открыть на Zara",
      outfitNote: "Фото товаров © Zara, использованы только как исходные референсы.",
      ovTitle: "О проекте", ovLead: "Нодовый процесс в Figma Weave: не одна большая генерация, а работа по шагам.",
      facts: [
        ["Инструмент", "Figma Weave (Weavy) — нодовый процесс"],
        ["Модель изображений", "Nano Banana 2.1 (редактирование и генерация)"],
        ["Исходники", "Один референс модели, фото товаров (верх, низ спереди и сзади), референсы поз в виде серых карт глубины (depth map)"],
        ["Результат", "Лист модели в 4 ракурсах + лист образа в 4 ракурсах + по кадру на каждую позу; две съёмки (6 кадров в студии, 6 на пляже)"],
        ["Съёмки", "Студия: белая стена, мягкий свет · Пляж: песок и причал, тёплый вечерний свет"],
      ],
      flowTitle: "Как я это делала", flowLead: "Каждый шаг решает одну задачу. Результат каждого шага я проверяла, прежде чем идти дальше.",
      steps: [
        ["Референсы", "Холст разделён на группы: модель, одежда, позы. Из 34 референсов поз (серые depth map) я оставила 9 и рядом с каждой положила описание позы на английском, чтобы его можно было скопировать."],
        ["Модель", "Не копия референса, а новый человек, похожий на него только настроением и типажом. Результат — кастинг-карта агентства: портрет анфас на чистом фоне, из которого потом сделан лист из 4 ракурсов."],
        ["Образ — эталон анфас", "Модель виртуально «одета» в верх, низ и обувь. Только этот шаг я повторяла, пока одежда не совпала с фото товаров. Здесь же зафиксировала, как носится верх: длина до тазовых косточек, не заправлен, лежит прямо над поясом."],
        ["Образ — ещё 3 ракурса", "Спина, профиль и 3/4 не генерировались с нуля, а выводились из эталона анфас; для спины добавлялось фото низа сзади. Так одежда не меняется от ракурса к ракурсу."],
        ["Кадры с позами", "К каждой ноде позы подключены только 1–2 подходящих ракурса (поза анфас → анфас, взгляд назад → спина), плюс depth map позы, фото низа, описание позы и общий промпт. Простые позы, например сидя, делались только по тексту."],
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
      disclaimer: "Неофициальный концепт, не связан с Zara и сделан не по её заказу. Одежда — реальные вещи Zara; модель сгенерирована ИИ и не существует.",
      look: "Look", close: "Закрыть", prev: "Назад", next: "Вперёд",
    },
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = [fromUrl, read("lang"), (navigator.language || "").slice(0, 2), "en"].find((l) => l && T[l]);
  const $ = (id) => document.getElementById(id);
  const lb = $("lb");

  function render(l) {
    const t = T[l];
    for (const [id, list] of Object.entries(WEAR)) $(id).innerHTML = list.map((o) => `
      <li class="wear__item">
        <img loading="lazy" decoding="async" src="${o.imgs[0]}" width="${o.w}" height="${o.h}" alt="ZARA ${esc(o.ko)}">
        <div>
          <p class="wear__name" lang="ko">ZARA · ${esc(o.ko)}</p>
          <a href="${o.url}" target="_blank" rel="noopener noreferrer" data-go="Lookbook · Zara: ${esc(o.ko)}">${esc(t.view)} <span aria-hidden="true">↗</span></a>
        </div>
      </li>`).join("");
    $("steps").innerHTML = t.steps.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("");
    $("blocks").innerHTML = t.blocks.map(([a, b, c]) => `<p><b>${esc(a)}</b> ${esc(b)} <em>(${esc(c)})</em></p>`).join("");
    $("principles").innerHTML = t.rules.map(([h, p]) => `<li><b>${esc(h)}.</b> ${esc(p)}</li>`).join("");
    $("fixes").innerHTML = t.fixes.map(([a, b, c]) => `<p><b>${esc(a)}.</b> ${esc(b)}. <span>→ ${esc(c)}</span></p>`).join("");
    $("learnings").innerHTML = t.learnings.map(([h, p]) => `<li><b>${esc(h)}.</b> ${esc(p)}</li>`).join("");
  }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-t]").forEach((el) => { const v = T[l][el.dataset.t]; if (typeof v === "string") el.innerHTML = v; });
    document.querySelectorAll(".bar__lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    render(l);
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
