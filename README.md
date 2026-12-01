# kate. — Web Designer & Web Publisher Portfolio

**[🔗 kvelvis.github.io/kate.portfolio](https://kvelvis.github.io/kate.portfolio/)** · [Behance](https://www.behance.net/kvelvis)

![Portfolio — first screen](docs/preview.jpg)

**한국어** · [English](#english)

웹디자이너 · 웹퍼블리셔 **블라소바 예카테리나(케이트)**의 포트폴리오입니다.
기획과 디자인(Figma)부터 퍼블리싱까지 직접 만들었고, 모든 프로젝트는 브라우저에서 바로 열어 볼 수 있습니다.

## 프로젝트

| | 프로젝트 | 분야 | 바로 보기 |
|---|---|---|---|
| 01 | 시야주 SIYAZU | 리디자인 · 커머스 — 메인부터 주문 완료까지 구매 전 과정 구현 | [사이트](https://kvelvis.github.io/kate.portfolio/cases/siyazu/index.html) |
| 02 | 묘한 커피 | 브랜딩 · 웹사이트 — 로고, 브랜드북, 고양이 입양 예약 | [사이트](https://kvelvis.github.io/kate.portfolio/cases/cat%20cafe/renew/index.html) |
| 03 | 단어 Dano | 개인 프로젝트 · 앱 기획 & UI/UX 디자인 | [케이스 스터디](https://kvelvis.github.io/kate.portfolio/cases/dano/index.html) · [Behance](https://www.behance.net/gallery/259203145/Dano-Korean-Vocabulary-App-UIUX-Case-Study) |
| 04 | FEEV | 리디자인 · 캠페인 페이지 | [사이트](https://kvelvis.github.io/kate.portfolio/cases/feev/index.html) |
| 05 | 한미반도체 | 리디자인 · B2B 기업 사이트 | [사이트](https://kvelvis.github.io/kate.portfolio/cases/hanmi/index.html) |
| 06 | 큐브성형외과의원 | 메디컬 사이트 (가상 병원) | [사이트](https://kvelvis.github.io/kate.portfolio/cases/cubehospital/index.html) |

![Project list](docs/projects.jpg)

## 포트폴리오 사이트 구현

- **React 19 + Vite**, GitHub Actions로 GitHub Pages 자동 배포
- **Three.js** — 끈에 매달린 3D 사원증(드래그로 흔들기), 프로젝트 6개가 붙은 회전 구(sphere)
- **GSAP** — 스크롤 등장 모션, `prefers-reduced-motion` 대응
- **한국어 · English · Русский** 3개 언어 전환
- **반응형**(PC · 태블릿 · 모바일)과 접근성: 키보드 조작, 스크린 리더용 프로젝트 목록, 명도 대비
- **SEO**: 구조화 데이터, Open Graph 미리보기, sitemap
- 각 프로젝트 사이트는 HTML · CSS · JavaScript로 직접 퍼블리싱 (`public/cases/`)

**AI 활용:** 일부 이미지 생성과 코드 작성 속도를 높이는 데 AI를 씁니다. 기획, 디자인 결정, 최종 코드 검토는 직접 합니다.

---

<a id="english"></a>

## English

Portfolio of **Ekaterina Vlasova (Kate)**, a web designer and web publisher based in Seoul.
I plan, design (Figma) and build every project myself; each one opens live in the browser — see the table above.

**Built with**

- **React 19 + Vite**, deployed to GitHub Pages by GitHub Actions
- **Three.js** — a 3D ID badge on a lanyard you can drag and swing, and a rotating sphere of six projects
- **GSAP** scroll animations that respect `prefers-reduced-motion`
- **Korean · English · Russian**
- **Responsive** (desktop, tablet, phone) and **accessible**: keyboard use, a plain project list for screen readers, checked contrast
- **SEO**: structured data, Open Graph previews, sitemap
- Each project site is hand-coded in HTML, CSS and JavaScript (`public/cases/`)

**On AI:** I use it to generate some images and to code faster; planning, design decisions and the final code review are mine.

## Run locally

```bash
npm install
npm run dev      # local server
npm run build    # production build → dist/
npm run lint
```

## Structure

- `src/data/` — all content: profile, projects (`work.js`), project panels (`caseStudies.js`)
- `src/sections/` — page sections (Hero, Work, Profile, About, Contact)
- `src/webgl/` — the lanyard badge (`badge.js`) and the project sphere (`sphere.js`)
- `public/cases/` — the project sites themselves
- `site.config.js` — site URL and SEO settings used at build time
- `worker/` — Cloudflare Worker for anonymous visit stats ([details](worker/README.md))
