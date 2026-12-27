import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {
  SITE_URL,
  SITE_URL_PLACEHOLDER,
  OG_IMAGE,
  NAVER_SITE_VERIFICATION,
  GOOGLE_SITE_VERIFICATION,
} from './site.config.js'
import { readFileSync } from 'node:fs'
import { profile, links, experience, languages, licenses, education, skillGroups } from './src/data/profile.js'
import { caseStudies } from './src/data/caseStudies.js'

// Plain-text copy of the portfolio for readers that don't run JavaScript: AI screening tools
// (e.g. GreetingHR), search engines, link previews. It sits inside #root, visually hidden,
// and React replaces it on start. The same text is published as /llms.txt.
const ko = (v) => (v == null ? '' : typeof v === 'string' ? v : v.ko ?? v.en ?? '')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
// project order, links and visibility come from work.js (it imports images, so read it as text)
function workItems() {
  const src = readFileSync(new URL('./src/data/work.js', import.meta.url), 'utf8')
  return src
    .split(/\n {2}\{\n/)
    .slice(1)
    .map((b) => ({
      id: b.match(/id: "([^"]+)"/)?.[1],
      href: b.match(/href: "([^"]*)"/)?.[1] || '',
      cs: b.match(/caseStudy: "([^"]+)"/)?.[1],
      desc: b.match(/desc: \{\s*ko: "([^"]+)"/)?.[1] || '',
      category: b.match(/category: \{ ko: "([^"]+)"/)?.[1] || '',
      hidden: /hidden: true/.test(b),
    }))
    .filter((w) => w.id && !w.hidden)
}
function portfolioText(url) {
  const abs = (u) => (/^https?:/.test(u) ? u : `${url}/${u.replace(/^\//, '')}`)
  const projects = workItems().map((w) => {
    const c = caseStudies[w.cs] || {}
    const l = c.links || {}
    const page = w.href || l.livePage || l.casePage
    return {
      title: ko(c.title) || w.id,
      sub: ko(c.titleEn),
      category: w.category,
      desc: w.desc,
      period: ko(c.period),
      role: ko(c.role),
      tools: (c.tools || []).map(ko).join(', '),
      story: (c.story || []).map((s) => ko(s.text)).join(' '),
      link: page ? encodeURI(decodeURI(abs(page))) : l.figma || l.behance || '',
    }
  })
  const jobs = experience.map((x) => ({
    title: `${ko(x.company)} · ${ko(x.role)}`,
    dates: ko(x.dates),
    duty: ko(x.duty),
  }))
  const skills = skillGroups.map((g) => `${g.group}: ${g.items.map((i) => ko(i.name)).join(', ')}`)
  return { projects, jobs, skills }
}
function staticHtml(url) {
  const { projects, jobs, skills } = portfolioText(url)
  return `<div class="static-copy">
<h1>케이트 Kate (Ekaterina Vlasova) — 웹디자이너 (퍼블리싱 가능)</h1>
<p>${esc(ko(profile.intro))} 디자인한 화면은 반응형 퍼블리싱까지 직접 완성합니다. 서울 거주, 구직 중 · 프리랜서 가능.</p>
<p>Web designer in Seoul who also builds what she designs (HTML, CSS, JavaScript, React), ${esc(profile.intro.en.match(/\d+ years/)?.[0] || '')} in Korea. Korean TOPIK 6, English TOEIC 875, Russian native. Open to work.</p>
<h2>프로젝트</h2>
${projects
  .map(
    (p) => `<article><h3>${esc(p.title)}${p.sub ? ` — ${esc(p.sub)}` : ''}</h3>
<p>${esc(p.category)}. ${esc(p.desc)}</p>
<p>${[p.period && `기간: ${esc(p.period)}`, p.role && `역할: ${esc(p.role)}`, p.tools && `도구: ${esc(p.tools)}`].filter(Boolean).join(' · ')}</p>
<p>${esc(p.story)}</p>${p.link ? `\n<p><a href="${esc(p.link)}">${esc(p.title)} 보기</a></p>` : ''}</article>`
  )
  .join('\n')}
<h2>경력</h2>
<ul>${jobs.map((j) => `<li>${esc(j.title)} (${esc(j.dates)}): ${esc(j.duty)}</li>`).join('')}</ul>
<h2>기술</h2>
<ul>${skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
<h2>자격증 · 학력 · 언어</h2>
<ul>${licenses.map((l) => `<li>${esc(ko(l.name))} (${esc(l.date)}, ${esc(ko(l.issuer))})</li>`).join('')}${education
    .map((e) => `<li>${esc(e.year)} ${esc(ko(e.desc))}</li>`)
    .join('')}${languages.map((l) => `<li>${esc(ko(l.name))}: ${esc(ko(l.note))}</li>`).join('')}</ul>
<h2>연락처</h2>
<p>Email: <a href="mailto:${esc(links.email)}">${esc(links.email)}</a> · Behance: <a href="${esc(links.behance)}">${esc(links.behance)}</a> · GitHub: <a href="${esc(links.github)}">${esc(links.github)}</a></p>
</div>`
}
function llmsTxt(url) {
  const { projects, jobs, skills } = portfolioText(url)
  return `# 케이트 Kate (Ekaterina Vlasova) — 웹디자이너 (퍼블리싱 가능)

> ${ko(profile.intro)} 디자인한 화면은 반응형 퍼블리싱까지 직접 완성합니다. 서울 거주, 구직 중 · 프리랜서 가능. Korean TOPIK 6, English TOEIC 875, Russian native.

## 프로젝트
${projects.map((p) => `- ${p.link ? `[${p.title}](${p.link})` : p.title}: ${p.category}. ${p.desc} ${p.role ? `역할: ${p.role}. ` : ''}${p.tools ? `도구: ${p.tools}. ` : ''}${p.story}`).join('\n')}

## 경력
${jobs.map((j) => `- ${j.title} (${j.dates}): ${j.duty}`).join('\n')}

## 기술
${skills.map((s) => `- ${s}`).join('\n')}

## 자격증 · 언어
${licenses.map((l) => `- ${ko(l.name)} (${l.date})`).join('\n')}
${languages.map((l) => `- ${ko(l.name)}: ${ko(l.note)}`).join('\n')}

## 연락처
- Email: ${links.email}
- Behance: ${links.behance}
- GitHub: ${links.github}
- Portfolio: ${url}/
`
}

// Adds URL-dependent SEO tags, Person structured data, robots.txt and sitemap.xml.
// Settings live in site.config.js.
function seo() {
  const url = SITE_URL && SITE_URL !== SITE_URL_PLACEHOLDER ? SITE_URL.replace(/\/$/, '') : ''

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: ['Kate', profile.nickname],
    jobTitle: profile.roles.join(' · '),
    knowsLanguage: ['ko', 'en', 'ru'],
    address: { '@type': 'PostalAddress', addressLocality: 'Seoul', addressCountry: 'KR' },
    ...(url && { url: `${url}/` }),
    ...(OG_IMAGE && url && { image: url + OG_IMAGE }),
    sameAs: [links.behance, links.github, links.linkedin, links.telegram && `https://t.me/${links.telegram}`].filter(Boolean),
  }

  return {
    name: 'seo-tags',
    transformIndexHtml(html) {
      const tags = []
      const meta = (attrs) => tags.push({ tag: 'meta', attrs, injectTo: 'head' })
      if (url) {
        tags.push({ tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' })
        meta({ property: 'og:url', content: `${url}/` })
        if (OG_IMAGE) {
          meta({ property: 'og:image', content: url + OG_IMAGE })
          meta({ property: 'og:image:width', content: '1200' })
          meta({ property: 'og:image:height', content: '630' })
          meta({ name: 'twitter:image', content: url + OG_IMAGE })
        }
      }
      if (NAVER_SITE_VERIFICATION) meta({ name: 'naver-site-verification', content: NAVER_SITE_VERIFICATION })
      if (GOOGLE_SITE_VERIFICATION) meta({ name: 'google-site-verification', content: GOOGLE_SITE_VERIFICATION })
      tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(person), injectTo: 'head' })
      // hidden from view but readable by tools that don't run JavaScript; React replaces it
      tags.push({ tag: 'style', children: '.static-copy{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}', injectTo: 'head' })
      return { html: html.replace('<div id="root"></div>', `<div id="root">${staticHtml(url || 'https://kvelvis.github.io/kate.portfolio')}</div>`), tags }
    },
    generateBundle() {
      if (!url) this.warn('site.config.js: SITE_URL is still a placeholder — canonical, og:url, og:image and sitemap.xml were skipped')
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`,
      })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(url || 'https://kvelvis.github.io/kate.portfolio') })
      if (url) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc></url>\n</urlset>\n`,
        })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
   base: '/kate.portfolio/',
  plugins: [react(), seo()],
})
