<template>
  <div class="min-h-screen flex flex-col bg-bg-surface font-sans text-text-primary">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-(--z-modal) focus:px-3 focus:py-2 focus:rounded-md focus:bg-action-primary focus:text-text-inverse"
    >
      본문으로 건너뛰기
    </a>

    <header
      class="sticky top-0 z-(--z-toolbar) h-14 shrink-0 flex items-center gap-6 px-5 border-b border-[color-mix(in_srgb,var(--color-border-default)_50%,var(--color-bg-surface))] bg-bg-surface"
    >
      <button
        type="button"
        class="lg:hidden inline-flex items-center justify-center w-control-lg h-control-lg border-none rounded-md bg-transparent text-icon-default cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        :aria-expanded="menuOpen"
        aria-controls="site-sidebar"
        aria-label="메뉴"
        @click="menuOpen = !menuOpen"
      >
        <Menu aria-hidden="true" :size="18" :stroke-width="2" />
      </button>
      <a
        :href="withBase('/')"
        class="site-logo shrink-0 lg:w-[calc(16rem-2.75rem)] text-lg font-bold tracking-tight leading-none whitespace-nowrap no-underline text-text-primary"
        aria-label="RND Design System 홈"
      >
        <!--
          RND 심볼. 20×20 칸 세 개에 R, N, D 를 기본 도형(직사각형, 반원, 삼각형, 원)만으로 짰다.
          R: 기둥 + 구멍 뚫린 반원 머리 + 사선 다리 / N: 사선 틈을 사이에 둔 두 삼각형 / D: 구멍 뚫린 반원
          높이는 옆 글자의 대문자 높이(Satoshi Bold 0.744em)와 같고, 바닥을 글자 기준선에 맞춰 한 줄로 읽힌다
        -->
        <svg aria-hidden="true" class="inline-block h-[0.744em] w-auto align-baseline" viewBox="0 0 68 20" fill="currentColor">
          <path fill-rule="evenodd" d="M0 0h8v20H0zM8 0h4a6 6 0 0 1 0 12H8zm4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM10 13h5l5 7h-7z" />
          <path d="M24 0v20h15zM29 0h15v20z" />
          <path fill-rule="evenodd" d="M48 0h10a10 10 0 0 1 0 20H48zm10 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
        </svg>
        <span class="hidden sm:inline ml-[0.4em]">Design System</span>
      </a>
      <button
        type="button"
        class="inline-flex items-center gap-2 sm:w-60 h-control-lg px-3 border border-border-default rounded-md bg-bg-surface text-base text-text-tertiary cursor-pointer hover:border-border-strong hover:text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        aria-haspopup="dialog"
        @click="searchOpen = true"
      >
        <SearchIcon aria-hidden="true" :size="16" :stroke-width="2" />
        <span class="hidden sm:inline">검색</span>
        <kbd
          class="hidden sm:inline ml-auto px-1.5 py-0.5 rounded-sm border border-border-default bg-bg-canvas text-2xs text-text-tertiary"
          >{{ shortcut }}</kbd
        >
      </button>
      <!--
        테마 선택: 시스템 설정 따르기, 라이트, 다크. 높이는 검색 버튼과 같다.
        칸은 바깥 테두리 위로 1px 겹쳐 있어, 고른 칸의 원 테두리가 바깥 테두리와 한 줄로 이어진다
      -->
      <div
        role="group"
        aria-label="테마"
        class="ml-auto inline-flex items-stretch h-control-lg rounded-full border border-border-default bg-bg-surface"
      >
        <button
          v-for="opt in THEME_OPTIONS"
          :key="opt.value"
          type="button"
          class="inline-flex items-center justify-center w-control-lg -my-px first:-ml-px last:-mr-px rounded-full border cursor-pointer transition-[background-color,color,border-color] duration-(--duration-fast) ease-standard focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring"
          :class="
            themeChoice === opt.value
              ? 'border-border-default bg-bg-surface text-text-primary'
              : 'border-transparent bg-transparent text-icon-muted hover:text-text-primary'
          "
          :aria-label="opt.label"
          :aria-pressed="themeChoice === opt.value"
          :title="opt.label"
          @click="setTheme(opt.value)"
        >
          <component :is="opt.icon" aria-hidden="true" :size="16" :stroke-width="2" />
        </button>
      </div>
    </header>

    <div class="flex flex-1 min-h-0">
      <aside
        id="site-sidebar"
        class="fixed lg:sticky top-14 z-(--z-dropdown) lg:z-auto h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-[color-mix(in_srgb,var(--color-border-default)_50%,var(--color-bg-surface))] bg-bg-surface px-3 py-5"
        :class="menuOpen ? 'block' : 'hidden lg:block'"
      >
        <nav aria-label="문서 메뉴" class="flex flex-col gap-1">
          <section v-for="section in theme.sidebar" :key="section.text">
            <button
              type="button"
              class="flex items-center gap-1.5 w-full px-2 py-1.5 border-none rounded-md bg-transparent text-base font-semibold text-left cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
              :class="sectionActive(section) ? 'text-text-primary' : 'text-text-secondary'"
              :aria-expanded="isOpen(section)"
              @click="toggle(section)"
            >
              <ChevronRight
                aria-hidden="true"
                class="text-icon-muted transition-transform duration-(--duration-fast) ease-standard"
                :class="{ 'rotate-90': isOpen(section) }"
                :size="14"
                :stroke-width="2"
              />
              {{ section.text }}
            </button>
            <!-- 높이를 0fr 에서 1fr 로 바꿔 내용 높이만큼 부드럽게 열고 닫는다. 닫힌 동안은 inert 로 링크에 초점이 가지 않게 한다 -->
            <div class="sidebar-collapse" :class="{ open: isOpen(section) }" :inert="!isOpen(section)">
              <div class="min-h-0 overflow-hidden">
                <ul class="m-0 pt-0.5 pb-2 pl-4 list-none flex flex-col gap-0.5">
                  <template v-for="item in section.items" :key="item.text">
                    <li v-if="item.items" class="mt-2 first:mt-0">
                      <div class="px-2 pt-1 pb-1 text-2xs font-semibold text-text-tertiary">{{ item.text }}</div>
                      <ul class="m-0 p-0 list-none flex flex-col gap-0.5">
                        <li v-for="leaf in item.items" :key="leaf.link">
                          <a :href="withBase(leaf.link)" :class="linkClass(leaf)" :aria-current="isActive(leaf) ? 'page' : undefined">{{
                            leaf.text
                          }}</a>
                        </li>
                      </ul>
                    </li>
                    <li v-else-if="item.featured" class="mb-1.5">
                      <!-- 전체 목록 입구. 아직 열어 보지 않았으면 점을 깜빡여 눌러 보게 한다 -->
                      <a
                        :href="withBase(item.link)"
                        class="group relative flex items-center gap-2.5 px-2.5 py-2 rounded-lg border no-underline transition-[border-color,background-color] duration-(--duration-fast) ease-standard focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
                        :class="
                          isActive(item)
                            ? 'border-border-emphasis bg-bg-surface-selected'
                            : 'border-border-default bg-bg-surface hover:border-border-emphasis hover:bg-bg-surface-hover-subtle'
                        "
                        :aria-current="isActive(item) ? 'page' : undefined"
                      >
                        <span
                          class="inline-flex items-center justify-center size-8 shrink-0 rounded-md bg-tone-primary-bg text-tone-primary-text"
                          aria-hidden="true"
                        >
                          <LayoutGrid :size="16" :stroke-width="2" />
                        </span>
                        <span class="flex flex-col min-w-0">
                          <span class="text-sm font-semibold text-text-primary">{{ item.text }}</span>
                          <span class="text-2xs text-text-tertiary">{{ item.hint }}</span>
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          class="ml-auto shrink-0 text-icon-muted transition-transform duration-(--duration-fast) ease-standard group-hover:translate-x-0.5 group-hover:text-link"
                          :size="16"
                          :stroke-width="2"
                        />
                        <span v-if="!allSeen" class="absolute top-1 right-1 flex size-2.5" aria-hidden="true">
                          <span class="absolute inline-flex size-full rounded-full bg-action-primary opacity-60 motion-safe:animate-ping" />
                          <span class="relative inline-flex size-2.5 rounded-full bg-action-primary" />
                        </span>
                      </a>
                    </li>
                    <li v-else>
                      <a :href="withBase(item.link)" :class="linkClass(item)" :aria-current="isActive(item) ? 'page' : undefined">{{
                        item.text
                      }}</a>
                    </li>
                  </template>
                </ul>
              </div>
            </div>
          </section>
        </nav>
      </aside>
      <div v-if="menuOpen" class="fixed inset-0 top-14 z-[5] bg-bg-overlay-scrim lg:hidden" @click="menuOpen = false" />

      <main id="main" class="flex-1 min-w-0">
        <NotFound v-if="page.isNotFound" />
        <Home v-else-if="frontmatter.layout === 'home'" />
        <!-- 페이지를 옮길 때마다 본문이 아래에서 올라오며 나타난다(route.path 가 바뀌면 다시 그려져 애니메이션이 재생된다) -->
        <div v-else :key="route.path" class="doc-enter flex justify-center gap-12 px-6 md:px-12 py-10">
          <article class="doc min-w-0 w-full max-w-[780px]" :class="{ 'max-w-[1040px]': frontmatter.wide }">
            <Content />
            <footer class="mt-16 pt-6 border-t border-border-default flex justify-between gap-4 text-sm">
              <a v-if="prev" :href="withBase(prev.link)" class="no-underline! text-text-secondary! hover:text-text-primary!"
                >← {{ prev.text }}</a
              >
              <span v-else />
              <a v-if="next" :href="withBase(next.link)" class="no-underline! text-text-secondary! hover:text-text-primary! text-right"
                >{{ next.text }} →</a
              >
            </footer>
          </article>
          <aside v-if="outline.length && !frontmatter.wide" class="hidden xl:block w-52 shrink-0">
            <nav class="sticky top-24" aria-label="이 페이지의 목차">
              <div class="mb-2 text-xs font-semibold text-text-primary">이 페이지</div>
              <ul class="m-0 p-0 list-none flex flex-col border-l border-border-default">
                <li v-for="h in outline" :key="h.id">
                  <a
                    :href="`#${h.id}`"
                    class="block -ml-px py-1 border-l-2 text-sm no-underline leading-snug"
                    :class="[
                      h.level === 3 ? 'pl-6' : 'pl-3',
                      activeHeading === h.id
                        ? 'border-action-primary text-action-primary font-medium'
                        : 'border-transparent text-text-secondary hover:text-text-primary'
                    ]"
                  >
                    {{ h.text }}
                  </a>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      </main>
    </div>
    <SearchDialog v-model="searchOpen" />
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { Menu, ChevronRight, ArrowRight, LayoutGrid, Search as SearchIcon, Sun, Moon, Monitor } from '@lucide/vue'
import SearchDialog from './components/SearchDialog.vue'
import Home from './components/Home.vue'
import NotFound from './components/NotFound.vue'

const { theme, page, frontmatter, site } = useData()
const route = useRoute()

/* '/components/AButton.html', '/components/AButton', '/components/' 를 같은 꼴로 맞춰 비교한다 */
const normalize = (p) => {
  let s = p
    .replace(/[?#].*$/, '')
    .replace(/\.html$/, '')
    .replace(/\/index$/, '/')
  const base = site.value.base.replace(/\/$/, '')
  if (base && s.startsWith(base)) s = s.slice(base.length)
  return s.length > 1 ? s.replace(/\/$/, '') : s || '/'
}
const current = computed(() => normalize(route.path))
const isActive = (item) => normalize(item.link) === current.value

/* All Components 를 한 번 열어 보면 깜빡이는 점을 더는 보이지 않는다. 서버에서 그릴 때는 점을 숨겨 두고 브라우저에서 확인한다 */
const SEEN_KEY = 'rnd-seen-all-components'
const allSeen = ref(true)
onMounted(() => {
  try {
    allSeen.value = localStorage.getItem(SEEN_KEY) === '1'
  } catch {
    allSeen.value = true
  }
})
watch(
  current,
  (path) => {
    if (path !== '/components') return
    allSeen.value = true
    try {
      localStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* 저장소를 쓸 수 없으면 이번 방문 동안만 숨긴다 */
    }
  },
  { immediate: typeof window !== 'undefined' }
)

const leaves = (section) => section.items.flatMap((i) => (i.items ? i.items : [i]))
const sectionActive = (section) => leaves(section).some(isActive)

/* 현재 페이지가 속한 구획은 열어 두고, 나머지는 사용자가 여닫은 상태를 기억한다 */
const opened = ref({})
const isOpen = (section) => opened.value[section.text] ?? sectionActive(section)
function toggle(section) {
  opened.value = { ...opened.value, [section.text]: !isOpen(section) }
}

const linkClass = (item) => [
  'block px-2 py-1.5 rounded-md text-base no-underline transition-[padding,background-color,color,scale] duration-(--duration-slow) ease-standard active:scale-[0.98] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring',
  /* 마우스를 올리면 글자가 오른쪽으로 8px 밀린다. 현재 페이지 항목은 움직이지 않는다 */
  isActive(item)
    ? 'bg-bg-surface-selected text-link font-medium'
    : 'text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary hover:pl-4'
]

const flat = computed(() => theme.value.sidebar.flatMap(leaves))
const index = computed(() => flat.value.findIndex(isActive))
const prev = computed(() => (index.value > 0 ? flat.value[index.value - 1] : null))
const next = computed(() => (index.value >= 0 && index.value < flat.value.length - 1 ? flat.value[index.value + 1] : null))

/* 목차는 렌더링된 본문의 h2 · h3 에서 읽는다 */
const menuOpen = ref(false)
const outline = ref([])
const activeHeading = ref('')
let observer = null

function collectOutline() {
  observer?.disconnect()
  const headings = [...document.querySelectorAll('.doc h2[id], .doc h3[id]')]
  outline.value = headings.map((h) => ({
    id: h.id,
    level: Number(h.tagName[1]),
    text: [...h.childNodes]
      .filter((n) => !(n.nodeType === 1 && n.classList.contains('header-anchor')))
      .map((n) => n.textContent)
      .join('')
      .trim()
  }))
  activeHeading.value = outline.value[0]?.id ?? ''
  if (!headings.length || typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) activeHeading.value = visible[0].target.id
    },
    { rootMargin: '-80px 0px -70% 0px' }
  )
  headings.forEach((h) => observer.observe(h))
}

/*
 * 테마: <html data-theme> 로 전환하고 고른 값을 저장한다.
 * system 이면 저장값을 지우고 운영체제 설정을 따르며, 설정이 바뀌면 바로 반영한다(첫 적용은 head 의 인라인 스크립트)
 */
const THEME_OPTIONS = [
  { value: 'system', label: '시스템 설정 따르기', icon: Monitor },
  { value: 'light', label: '라이트 테마', icon: Sun },
  { value: 'dark', label: '다크 테마', icon: Moon }
]
const themeChoice = ref('system')
let systemQuery
const systemTheme = () => (systemQuery?.matches ? 'dark' : 'light')
function applyTheme() {
  const mode = themeChoice.value === 'system' ? systemTheme() : themeChoice.value
  document.documentElement.setAttribute('data-theme', mode)
}
function setTheme(value) {
  themeChoice.value = value
  applyTheme()
  try {
    if (value === 'system') localStorage.removeItem('rnd-theme')
    else localStorage.setItem('rnd-theme', value)
  } catch {
    /* 저장소를 쓸 수 없으면 이번 방문 동안만 유지 */
  }
}
function onSystemThemeChange() {
  if (themeChoice.value === 'system') applyTheme()
}

/* 검색: 버튼, ⌘K / Ctrl+K, 또는 입력 중이 아닐 때 '/' 로 연다 */
const searchOpen = ref(false)
const shortcut = ref('Ctrl K')
function onGlobalKeydown(e) {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName) || e.target?.isContentEditable
  if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
    e.preventDefault()
    searchOpen.value = !searchOpen.value
  } else if (e.key === '/' && !typing && !searchOpen.value) {
    e.preventDefault()
    searchOpen.value = true
  }
}

onMounted(() => {
  nextTick(collectOutline)
  systemQuery = window.matchMedia('(prefers-color-scheme: dark)')
  systemQuery.addEventListener('change', onSystemThemeChange)
  try {
    const saved = localStorage.getItem('rnd-theme')
    themeChoice.value = saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    themeChoice.value = 'system'
  }
  if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.value = '⌘K'
  window.addEventListener('keydown', onGlobalKeydown)
})
watch(
  () => route.path,
  () => {
    menuOpen.value = false
    nextTick(() => setTimeout(collectOutline, 0))
  }
)
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('keydown', onGlobalKeydown)
  systemQuery?.removeEventListener('change', onSystemThemeChange)
})
</script>
