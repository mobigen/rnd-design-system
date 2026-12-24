import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'

const docsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/* 컴포넌트 사이드바는 docs/components/list.md 의 목록 표에서 만든다 — 색인과 메뉴가 어긋나지 않게 한 곳만 고치면 된다.
   표시 이름에는 A 접두사를 붙이지 않고 알파벳 순으로 늘어놓는다 */
function componentItems() {
  const lines = fs.readFileSync(path.join(docsDir, 'components/list.md'), 'utf8').split('\n')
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
  /* 목록 원본은 사이드바와 카드가 읽기만 하는 파일이라 페이지로 만들지 않는다 */
  srcExclude: ['components/list.md'],
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    codeCopyButtonTitle: '코드 복사',
    config(md) {
      /* 컴포넌트 문서의 Notes 는 원본 md 에 그대로 두고(build:ai 가 읽는다) 화면에서만 접어 보여 준다 */
      md.core.ruler.push('fold-component-notes', (state) => {
        if (!/^components\/A[A-Za-z]+\.md$/.test(state.env?.relativePath ?? '')) return
        const t = state.tokens
        const start = t.findIndex((tok, i) => tok.type === 'heading_open' && tok.tag === 'h2' && t[i + 1]?.content === 'Notes')
        if (start < 0) return
        const bodyFrom = start + 3
        let end = t.findIndex((tok, i) => i >= bodyFrom && tok.type === 'heading_open' && (tok.tag === 'h1' || tok.tag === 'h2'))
        if (end < 0) end = t.length
        const firstList = t.slice(bodyFrom, end).find((tok) => tok.type === 'bullet_list_open')
        const count = firstList
          ? t.slice(bodyFrom, end).filter((tok) => tok.type === 'list_item_open' && tok.level === firstList.level + 1).length
          : 0
        const open = new state.Token('html_block', '', 0)
        open.content = `<details class="notes-fold"><summary>참고 사항${count ? ` ${count}개` : ''} 보기</summary>\n`
        const close = new state.Token('html_block', '', 0)
        close.content = '</details>\n'
        t.splice(end, 0, close)
        t.splice(bodyFrom, 0, open)
      })
    }
  },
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
  vite: {
    plugins: [tailwindcss()],
    /* 화면 예시(demos/patterns)는 과제 코드와 똑같이 패키지 이름으로 import 한다. LLM 문서에 그대로 실리기 때문이다.
       문서 사이트에서는 그 이름을 저장소의 컴포넌트 진입점으로 연결한다. styles 같은 하위 경로는 건드리지 않도록 이름 전체만 맞춘다 */
    resolve: {
      alias: [{ find: /^@mobigen\/rnd-design-system$/, replacement: path.join(docsDir, '../components/index.js') }]
    }
  },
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
      {
        text: 'AI',
        items: [
          { text: 'LLM으로 화면 만들기', link: '/llm' },
          { text: 'A2UI', link: '/a2ui' }
        ]
      },
      {
        text: 'Foundations',
        items: [
          { text: 'Colors', link: '/foundations/colors' },
          { text: 'Typography', link: '/foundations/typography' },
          { text: 'Spacing & Sizing', link: '/foundations/spacing' },
          { text: 'Layout', link: '/foundations/layout' },
          { text: 'Icons', link: '/foundations/icons' },
          { text: 'Token Reference', link: '/tokens' }
        ]
      },
      {
        text: 'Patterns',
        items: [
          { text: 'All Patterns', link: '/patterns/' },
          { text: '목록 화면', link: '/patterns/list' },
          { text: '카탈로그 화면', link: '/patterns/catalog' },
          { text: '상세 화면', link: '/patterns/detail' },
          { text: '입력 폼', link: '/patterns/form' },
          { text: '대시보드', link: '/patterns/dashboard' },
          { text: '로그인', link: '/patterns/login' },
          { text: '사이드바형 레이아웃', link: '/patterns/layout-sidebar' },
          { text: '상단 메뉴형 레이아웃', link: '/patterns/layout-topnav' }
        ]
      },
      {
        text: 'Components',
        items: [
          /* 처음 온 사람이 전체 목록부터 보도록 메뉴에서 눈에 띄게 그린다(Layout.vue 의 featured) */
          { text: 'All Components', link: '/components/', featured: true, hint: `${componentList.length}개를 한눈에 보기` },
          ...componentList
        ]
      }
    ]
  }
})
