<template>
  <div class="mx-auto w-full max-w-[1040px] px-6 md:px-12 py-12 flex flex-col gap-24">
    <!-- 첫 화면: 도형 낙하 상자 안 왼쪽 위에 제목, 설명, 시작하기 버튼을 둔다. 전체 컴포넌트 링크는 도형 사이 가운데에 있다 -->
    <ShapeDrop>
      <div class="flex flex-col items-start gap-3 text-left">
        <h1 class="font-satoshi m-0 text-[40px] leading-[1.15] font-bold tracking-tight text-text-primary">{{ frontmatter.hero.title }}</h1>
        <p class="m-0 max-w-[560px] text-md leading-relaxed text-text-secondary">{{ frontmatter.hero.text }}</p>
        <a
          :href="withBase('/getting-started')"
          class="mt-2 inline-flex items-center h-control-xl px-4 rounded-md bg-action-primary text-base font-medium text-text-inverse no-underline transition-[background-color,scale] duration-(--duration-fast) ease-standard hover:bg-action-primary-hover active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          시작하기
        </a>
      </div>
    </ShapeDrop>

    <section v-for="section in frontmatter.sections" :key="section.title" class="flex flex-col gap-5">
      <!-- 흰 카드 2열. 카드마다 위에 그 문서를 짐작하게 하는 흐린 미리보기, 아래에 제목과 설명을 두고 마우스를 올리면 화살표가 나타난다 -->
      <div class="guide-grid grid grid-cols-1 md:grid-cols-2 gap-4">
        <a
          v-for="card in section.cards"
          :key="card.link"
          :href="withBase(card.link)"
          class="guide-cell group flex flex-col justify-between gap-8 min-h-[300px] p-8 rounded-2xl border bg-bg-surface no-underline transition-[border-color,box-shadow] duration-(--duration-base) ease-standard hover:shadow-elevation-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <div aria-hidden="true" class="guide-preview flex flex-1 items-center justify-center">
            <!-- 설치: 명령어 상자 -->
            <div v-if="card.preview === 'install'" class="flex w-full max-w-[340px] flex-col gap-3">
              <div
                class="flex items-center justify-between gap-3 h-12 px-4 rounded-lg border border-border-default bg-bg-surface font-mono text-sm"
              >
                <span><span class="text-text-disabled">$</span> npm install @mobigen/rnd-design-system</span>
                <Copy :size="16" :stroke-width="1.75" class="shrink-0 text-icon-muted" />
              </div>
              <div class="flex items-center gap-3 h-12 px-4 rounded-lg border border-border-default bg-bg-surface font-mono text-sm">
                <span class="text-text-disabled">import</span><span>{ AButton }</span>
              </div>
            </div>

            <!-- 컴포넌트: 실제 컴포넌트를 흐리게 늘어놓는다 -->
            <div v-else-if="card.preview === 'components'" class="flex w-full max-w-[380px] flex-col gap-3" inert>
              <div class="flex items-center gap-3">
                <div class="flex flex-1 items-center gap-2 h-11 px-3.5 rounded-lg border border-border-default bg-bg-surface text-base">
                  <Search :size="16" :stroke-width="1.75" class="text-icon-muted" />검색어 입력
                </div>
                <div class="flex items-center gap-2 h-11 px-4 rounded-lg border border-border-default bg-bg-surface text-base font-medium">
                  <UserPlus :size="16" :stroke-width="1.75" />공유
                </div>
              </div>
              <div class="flex items-center gap-3">
                <div class="flex items-center justify-center w-11 h-11 rounded-lg border border-border-default bg-bg-surface">
                  <Bell :size="18" :stroke-width="1.75" />
                </div>
                <div class="flex items-center gap-1 h-11 p-1 rounded-lg border border-border-default bg-bg-surface">
                  <span class="flex items-center justify-center w-9 h-full rounded-md bg-bg-surface-hover"
                    ><LayoutGrid :size="16" :stroke-width="1.75"
                  /></span>
                  <span class="flex items-center justify-center w-9 h-full"><List :size="16" :stroke-width="1.75" /></span>
                </div>
                <div class="flex flex-1 items-center h-11 rounded-lg border border-border-default bg-bg-surface text-base">
                  <span class="px-3.5 border-r border-border-default h-full flex items-center">이름</span>
                  <span class="px-3.5 text-text-disabled">값</span>
                </div>
              </div>
            </div>

            <!-- 색상: 색 막대 -->
            <div v-else-if="card.preview === 'colors'" class="flex w-full max-w-[380px] justify-between">
              <span
                v-for="c in SWATCHES"
                :key="c"
                class="flex justify-center w-9 h-28 py-3 rounded-full border border-border-default bg-bg-surface"
              >
                <span class="w-2.5 h-full rounded-full" :style="{ background: `var(--color-${c})` }" />
              </span>
            </div>

            <!-- Figma: 로고와 그 뒤의 점선 작도선. 로고 조각의 경계(19 단위 칸)를 따라 선을 긋는다 -->
            <div v-else-if="card.preview === 'figma'" class="relative flex items-center justify-center w-full max-w-[380px] h-[168px]">
              <!-- 가로선: 로고 높이 96px 를 19 단위 3칸(32px)으로 나눈 경계. 높이가 고정이라 늘려 그려도 위치가 맞는다 -->
              <svg class="absolute inset-0 w-full h-full text-border-strong" viewBox="0 0 380 168" fill="none" preserveAspectRatio="none">
                <path
                  d="M0 36H380M0 68H380M0 100H380M0 132H380"
                  stroke="currentColor"
                  stroke-dasharray="4 4"
                  vector-effect="non-scaling-stroke"
                />
              </svg>
              <!-- 세로선: 가운데를 기준으로 로고 폭(64px)의 양 끝과 가운데 -->
              <span
                v-for="x in ['-32px', '0px', '32px']"
                :key="x"
                class="absolute top-0 bottom-0 border-l border-dashed border-border-strong"
                :style="{ left: `calc(50% + ${x})` }"
              />
              <svg class="relative h-[96px] w-auto" viewBox="0 0 38 57">
                <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe" />
                <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83" />
                <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262" />
                <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e" />
                <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff" />
              </svg>
            </div>

            <!-- 토큰 가이드: 원본 하나에서 여러 결과물이 나오는 흐름 -->
            <div v-else-if="card.preview === 'tokens'" class="flex w-full max-w-[380px] items-center gap-4">
              <span class="flex items-center h-11 px-4 rounded-lg border border-border-default bg-bg-surface font-mono text-sm"
                >tokens/*.json</span
              >
              <span class="flex-1 h-px border-t border-dashed border-border-strong" />
              <div class="flex flex-col gap-2">
                <span
                  v-for="t in ['CSS', 'Tailwind', 'Figma']"
                  :key="t"
                  class="flex items-center h-9 px-3.5 rounded-lg border border-border-default bg-bg-surface text-sm"
                >
                  {{ t }}
                </span>
              </div>
            </div>

            <!-- 토큰 레퍼런스: 이름과 값 목록 -->
            <div
              v-else-if="card.preview === 'reference'"
              class="w-full max-w-[380px] rounded-lg border border-border-default bg-bg-surface font-mono text-sm"
            >
              <div
                v-for="r in REFERENCE"
                :key="r.name"
                class="flex items-center justify-between gap-3 h-10 px-4 border-b border-border-default last:border-b-0"
              >
                <span>{{ r.name }}</span>
                <span class="flex items-center gap-2 text-text-disabled">
                  <span class="w-3 h-3 rounded-sm border border-border-default" :style="{ background: r.value }" />{{ r.value }}
                </span>
              </div>
            </div>
          </div>

          <div class="flex items-end justify-between gap-4">
            <div class="flex flex-col gap-1">
              <span class="text-md font-semibold text-text-primary">{{ card.title }}</span>
              <span class="text-base leading-relaxed text-text-secondary">{{ card.text }}</span>
            </div>
            <!-- 마우스를 올리면 왼쪽에서 밀려 들어오며 나타난다 -->
            <ArrowRight aria-hidden="true" class="guide-arrow shrink-0 mb-1 text-icon-default" :size="22" :stroke-width="1.75" />
          </div>
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useData, withBase } from 'vitepress'
import { ArrowRight, Bell, Copy, LayoutGrid, List, Search, UserPlus } from '@lucide/vue'
import ShapeDrop from './ShapeDrop.vue'

const { frontmatter } = useData()

/* 색상 칸의 색 막대. 실제 토큰 색을 그대로 쓴다 */
const SWATCHES = ['slate-500', 'primary-600', 'primary-400', 'purple-700', 'pink-700', 'red-600', 'amber-600', 'green-600', 'teal-700']
const REFERENCE = [
  { name: '--color-text-primary', value: '#292e34' },
  { name: '--color-action-primary', value: '#233577' },
  { name: '--color-bg-surface-selected', value: '#e9f4ff' }
]
</script>

<style scoped>
/* 미리보기는 흐린 회색으로 두고, 카드에 마우스를 올리면 또렷해진다. 색 막대는 색을 유지한 채 조금 흐리게 둔다 */
.guide-preview {
  color: var(--color-text-tertiary);
  opacity: 0.85;
  transition:
    opacity var(--duration-base) var(--easing-standard),
    color var(--duration-base) var(--easing-standard);
}
/* 카드 선은 기본 테두리 색을 절반쯤 흰색에 섞어 옅게 쓴다. 마우스를 올리면 기본 테두리 색이 된다 */
.guide-cell {
  border-color: color-mix(in srgb, var(--color-border-default) 50%, var(--color-bg-surface));
}
.guide-cell:hover {
  border-color: var(--color-border-default);
}
.guide-arrow {
  opacity: 0;
  transform: translateX(-8px);
  transition:
    opacity var(--duration-base) var(--easing-standard),
    transform var(--duration-base) var(--easing-standard);
}
.guide-cell:hover .guide-arrow,
.guide-cell:focus-visible .guide-arrow {
  opacity: 1;
  transform: translateX(0);
}
@media (prefers-reduced-motion: reduce) {
  .guide-arrow {
    transform: none;
  }
}
.guide-cell:hover .guide-preview,
.guide-cell:focus-visible .guide-preview {
  color: var(--color-text-secondary);
  opacity: 1;
}
</style>
