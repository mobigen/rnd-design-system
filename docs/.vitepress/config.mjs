import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'

const docsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/* 컴포넌트 사이드바는 docs/components/README.md 의 목록 표에서 만든다 — 색인과 메뉴가 어긋나지 않게 한 곳만 고치면 된다.
   표시 이름에는 A 접두사를 붙이지 않고 알파벳 순으로 늘어놓는다 */
function componentItems() {
  const lines = fs.readFileSync(path.join(docsDir, 'components/README.md'), 'utf8').split('\n')
  const items = []
  for (const line of lines) {
    const row = line.match(/^\| \[(.+?)\]\(\.\/(A[A-Za-z]+)\.md\) \| (.+?) \|$/)
    if (row) items.push({ text: row[1], code: row[2], desc: row[3], link: `/components/${row[2]}` })
  }
  return items.sort((a, b) => a.text.localeCompare(b.text, 'en', { sensitivity: 'base' }))
}

const componentList = componentItems()

export default defineConfig({
  /* 사이트를 올리는 경로. GitHub Pages(https://mobigen.github.io/rnd-design-system/)처럼 하위 경로에 올릴 때 배포 워크플로가 DOCS_BASE 로 넘긴다.
     로컬 개발과 미리 보기는 루트(/)다 */
  base: process.env.DOCS_BASE || '/',
  lang: 'ko-KR',
  title: 'RND Design System',
  description: '국책 과제 화면의 공통 기준이 되는 디자인 토큰, 스타일, 컴포넌트',
  appearance: false,
  cleanUrls: true,
  rewrites: { 'components/README.md': 'components/index.md' },
  markdown: { theme: { light: 'github-light', dark: 'github-dark' }, codeCopyButtonTitle: '코드 복사' },
  /* 첫 화면이 그려지기 전에 저장된 테마(없으면 시스템 설정)를 적용해 깜빡임을 막는다 */
  head: [
    /* 로고 글자 전용 서체(Satoshi Bold, Fontshare 무료 서체). 로고에만 쓰므로 700 한 굵기만 불러온다 */
    ['link', { rel: 'preconnect', href: 'https://api.fontshare.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://api.fontshare.com/v2/css?f[]=satoshi@700&display=swap' }],
    [
      'script',
      {},
      "(function(){try{var t=localStorage.getItem('rnd-theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t)}catch(e){}})()"
    ]
  ],
  vite: { plugins: [tailwindcss()] },
  themeConfig: {
    /* 로컬 검색 색인을 만들게 한다 — 검색 창은 theme/components/SearchDialog.vue 가 직접 그린다 */
    search: { provider: 'local' },
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Installation', link: '/getting-started' },
          { text: 'Figma Library', link: '/figma' }
        ]
      },
      { text: 'AI', items: [{ text: 'A2UI', link: '/a2ui' }] },
      {
        text: 'Foundations',
        items: [
          { text: 'Colors', link: '/foundations/colors' },
          { text: 'Typography', link: '/foundations/typography' },
          { text: 'Spacing & Sizing', link: '/foundations/spacing' },
          { text: 'Icons', link: '/foundations/icons' },
          { text: 'Token Guide', link: '/tokens-guide' },
          { text: 'Token Reference', link: '/tokens' }
        ]
      },
      { text: 'Components', items: [{ text: 'All Components', link: '/components/' }, ...componentList] }
    ]
  }
})
