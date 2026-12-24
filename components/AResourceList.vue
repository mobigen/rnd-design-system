<template>
  <AEmptyState v-if="!items.length" size="sm" :description="emptyText" />
  <ul
    v-else
    class="m-0 p-0 list-none font-sans"
    :class="view === 'grid' ? ['grid gap-5', COLUMNS[columns]] : 'flex flex-col rounded-lg border border-border-subtle bg-bg-surface'"
    :style="view === 'grid' && columns === 'auto' ? AUTO_GRID : undefined"
    :aria-label="ariaLabel || undefined"
  >
    <li
      v-for="(item, i) in items"
      :key="item.id ?? i"
      class="min-w-0 @container"
      :class="view === 'list' && 'border-b border-border-subtle last:border-b-0'"
    >
      <!-- 카드: 머리 줄(종류, 형식, 상태), 제목과 설명, 규모 숫자, 컬럼 미리보기, 담당자 줄 순서다. 칸 높이를 맞추려고 h-full 로 늘린다 -->
      <article
        v-if="view === 'grid'"
        class="relative flex flex-col h-full overflow-hidden rounded-xl border border-border-subtle bg-bg-surface transition-[box-shadow,border-color] duration-(--duration-fast) ease-standard hover:border-border-default hover:shadow-elevation-2"
      >
        <div class="flex flex-col flex-1 gap-4 px-5 pt-5 pb-5">
          <!-- 머리 줄: 색 띠 없이 아이콘 칸만 옅은 파랑으로 칠한다. 장식 대신 종류와 형식을 읽히게 둔다 -->
          <div class="flex items-center gap-3 min-w-0">
            <span class="inline-flex items-center justify-center size-10 shrink-0 rounded-lg" :class="ACCENT_BG" aria-hidden="true">
              <component :is="item.icon || typeOf(item).icon" :size="18" :stroke-width="1.75" />
            </span>
            <p class="flex flex-col m-0 min-w-0 text-xs">
              <span class="flex items-center gap-1 font-semibold whitespace-nowrap" :class="ACCENT_TEXT">
                {{ typeOf(item).label }}
                <template v-if="item.private">
                  <Lock :size="12" :stroke-width="2.25" class="shrink-0 text-icon-muted" aria-hidden="true" />
                  <span class="sr-only">비공개</span>
                </template>
              </span>
              <span v-if="item.format" class="font-mono text-text-tertiary truncate">{{ item.format }}</span>
            </p>
            <!-- 제목 링크가 카드 전체를 덮으므로 상태와 동작 버튼은 그 위(z-10)에 둔다 -->
            <div class="relative z-10 flex items-center gap-2 ml-auto shrink-0 self-start">
              <ABadge v-if="item.status" :tone="item.status.tone || 'neutral'" size="sm">{{ item.status.label }}</ABadge>
              <slot name="actions" :item="item" />
            </div>
          </div>

          <div class="flex flex-col gap-1 min-w-0">
            <h3 class="m-0 text-base font-semibold text-text-primary truncate">
              <component
                :is="item.href ? 'a' : 'button'"
                v-bind="titleAttrs(item)"
                :class="[TITLE_LINK, 'after:rounded-xl']"
                @click="onTitle(item)"
                >{{ item.title }}</component
              >
            </h3>
            <p v-if="item.description" class="m-0 text-sm text-text-tertiary line-clamp-2">{{ item.description }}</p>
          </div>

          <!-- 좁은 카드(16rem 미만)에서는 숫자가 잘리지 않도록 이름과 값을 한 줄씩 세로로 쌓는다 -->
          <dl
            v-if="item.stats?.length"
            class="flex flex-col m-0 rounded-lg border border-border-subtle divide-y divide-border-subtle @3xs:flex-row @3xs:divide-y-0 @3xs:divide-x"
          >
            <div
              v-for="s in item.stats"
              :key="s.label"
              class="flex items-baseline justify-between gap-2 min-w-0 px-3 py-1.5 @3xs:flex-1 @3xs:flex-col-reverse @3xs:items-start @3xs:justify-start @3xs:gap-0.5 @3xs:px-2.5 @3xs:py-2 @2xs:px-3"
            >
              <dt class="text-2xs text-text-tertiary truncate">{{ s.label }}</dt>
              <dd class="m-0 text-sm @2xs:text-base font-semibold text-text-primary tabular-nums truncate">{{ s.value }}</dd>
            </div>
          </dl>

          <ul v-if="item.fields?.length" class="flex flex-wrap gap-1 m-0 p-0 list-none" aria-label="주요 컬럼">
            <li
              v-for="f in item.fields.slice(0, maxFields)"
              :key="f.name"
              class="inline-flex items-center gap-1 h-6 px-1.5 rounded-sm bg-bg-surface-hover text-2xs font-mono text-text-secondary"
            >
              <component :is="fieldOf(f).icon" :size="12" :stroke-width="2.25" class="text-icon-muted" aria-hidden="true" />
              {{ f.name }}<span class="sr-only"> ({{ fieldOf(f).label }})</span>
            </li>
            <li v-if="moreFields(item) > 0" class="inline-flex items-center h-6 px-1.5 text-2xs text-text-tertiary">
              +{{ moreFields(item) }}
            </li>
          </ul>
        </div>

        <div v-if="item.owner || item.updated" class="flex items-center gap-2 px-5 py-3 border-t border-border-subtle">
          <template v-if="item.owner">
            <AAvatar size="sm" :src="item.owner.src" :initials="ownerInitials(item)" :alt="item.owner.name" />
            <span class="text-xs text-text-secondary truncate">{{ item.owner.name }}</span>
          </template>
          <span v-if="item.updated" class="inline-flex items-center gap-1 ml-auto text-xs text-text-tertiary whitespace-nowrap">
            <Clock :size="12" :stroke-width="2" aria-hidden="true" />{{ item.updated }}
          </span>
        </div>
      </article>

      <!-- 한 줄 목록: 줄마다 같은 폭 칸에 숫자를 두어 위아래 줄끼리 비교하기 쉽게 한다 -->
      <article
        v-else
        class="relative flex items-center gap-4 px-4 py-3 transition-[background] duration-(--duration-fast) ease-standard hover:bg-bg-surface-hover-subtle"
      >
        <span class="inline-flex items-center justify-center size-8 shrink-0 rounded-md" :class="ACCENT_BG" aria-hidden="true">
          <component :is="item.icon || typeOf(item).icon" :size="16" :stroke-width="1.75" />
        </span>
        <div class="flex flex-col gap-0.5 flex-1 min-w-0">
          <h3 class="m-0 text-base font-semibold text-text-primary truncate">
            <component :is="item.href ? 'a' : 'button'" v-bind="titleAttrs(item)" :class="TITLE_LINK" @click="onTitle(item)">{{
              item.title
            }}</component>
          </h3>
          <p class="flex items-center gap-1.5 m-0 text-xs text-text-tertiary min-w-0 overflow-hidden whitespace-nowrap">
            <span class="font-semibold shrink-0" :class="ACCENT_TEXT">{{ typeOf(item).label }}</span>
            <Lock v-if="item.private" :size="12" :stroke-width="2.25" class="shrink-0" aria-hidden="true" />
            <span v-if="item.private" class="sr-only">비공개</span>
            <span v-if="item.format" class="font-mono shrink-0">{{ item.format }}</span>
            <span v-if="item.description" class="truncate">{{ item.description }}</span>
          </p>
        </div>
        <!-- 카드와 같은 모양으로 숫자를 테두리 상자에 칸을 나눠 담는다. 칸 폭이 같아 위아래 줄끼리 맞고, 목록 폭이 넉넉하면(56rem 이상) 칸을 넓힌다 -->
        <dl v-if="item.stats?.length" class="flex m-0 shrink-0 rounded-lg border border-border-subtle divide-x divide-border-subtle">
          <div v-for="s in item.stats" :key="s.label" class="flex flex-col-reverse gap-0.5 w-20 px-3 py-1.5 @4xl:w-28 @4xl:px-4 @4xl:py-2">
            <dt class="text-2xs text-text-tertiary truncate">{{ s.label }}</dt>
            <dd class="m-0 text-sm font-semibold text-text-primary tabular-nums truncate">{{ s.value }}</dd>
          </div>
        </dl>
        <!-- 담당자 칸은 목록 폭이 넉넉할 때(42rem 이상)만 보인다. 좁으면 제목 칸을 먼저 살린다. 숫자 상자와 붙어 보이지 않게 왼쪽을 더 띄운다 -->
        <div v-if="item.owner || item.updated" class="hidden @2xl:flex items-center gap-2 w-28 pl-4 shrink-0">
          <AAvatar v-if="item.owner" size="sm" :src="item.owner.src" :initials="ownerInitials(item)" :alt="item.owner.name" />
          <div class="flex flex-col min-w-0">
            <span v-if="item.owner" class="text-xs text-text-secondary truncate">{{ item.owner.name }}</span>
            <span v-if="item.updated" class="text-2xs text-text-tertiary truncate">{{ item.updated }}</span>
          </div>
        </div>
        <div class="relative z-10 flex items-center justify-end gap-3 w-32 shrink-0">
          <ABadge v-if="item.status" :tone="item.status.tone || 'neutral'" size="sm">{{ item.status.label }}</ABadge>
          <slot name="actions" :item="item" />
        </div>
      </article>
    </li>
  </ul>
</template>

<script setup>
/**
 * 데이터셋, 테이블, 모델, API, 파일 같은 데이터 자원을 카드 격자나 한 줄 목록으로 늘어놓는다.
 * 같은 items 를 view 값만 바꿔 두 모양으로 보여 준다.
 */
import { Braces, Brain, Calendar, Clock, Database, FileText, Hash, Lock, MapPin, Plug, Sheet, ToggleLeft, Type } from '@lucide/vue'
import AAvatar from './AAvatar.vue'
import ABadge from './ABadge.vue'
import AEmptyState from './AEmptyState.vue'

const props = defineProps({
  /* [{ id, title, description, type, format, private, status, stats, fields, fieldCount, owner, updated, href, icon }] */
  items: { type: Array, default: () => [] },
  /* grid 는 카드 격자, list 는 한 줄 목록이다 */
  view: {
    type: String,
    default: 'grid',
    validator: (v) => ['grid', 'list'].includes(v)
  },
  /* 카드 격자의 열 수. auto 는 카드 최소 폭(16rem)에 맞춰 화면이 넓을수록 열을 늘린다. view 가 list 면 쓰지 않는다 */
  columns: {
    type: [String, Number],
    default: 'auto',
    validator: (v) => ['auto', 2, 3, 4, 5].includes(v)
  },
  /* 카드에 보이는 컬럼 수. 넘는 컬럼은 +n 으로 줄인다 */
  maxFields: { type: Number, default: 4 },
  /* 목록의 접근성 이름. 화면에 보이는 소제목이 없을 때 준다 */
  ariaLabel: { type: String, default: '' },
  /* items 가 비었을 때 보이는 문구 */
  emptyText: { type: String, default: '항목이 없습니다' }
})

const emit = defineEmits(['open'])

/* 클래스 이름을 문자열 그대로 두어야 Tailwind 가 찾아 만든다 */
const COLUMNS = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5', auto: '' }
/* 열 수를 정하지 않으면 칸을 16rem 이상으로 두고 들어가는 만큼 채우되, 아주 넓은 화면에서도 5열을 넘지 않게 한다.
   칸 최소 폭을 '16rem' 과 '5열로 나눈 폭' 중 큰 값으로 잡으면 6번째 칸이 들어갈 자리가 생기지 않는다(5rem 은 gap-5 네 칸).
   auto-fill 이라 항목이 적어도 카드가 넓게 늘어나지 않고, min(100%, …) 는 목록 폭이 16rem 보다 좁을 때 넘치지 않게 한다 */
const AUTO_GRID = { gridTemplateColumns: 'repeat(auto-fill, minmax(max(min(100%, 16rem), calc((100% - 5rem) / 5)), 1fr))' }

/* 색은 종류와 상관없이 옅은 파랑 하나로 둔다. 여러 색을 칠하면 상태 배지와 섞여 시선이 흩어진다. 종류는 아이콘과 글자로 구분한다 */
const ACCENT_BG = 'bg-tone-blue-bg text-tone-blue-text'
const ACCENT_TEXT = 'text-tone-blue-text'
const TYPES = {
  dataset: { label: '데이터셋', icon: Database },
  table: { label: '테이블', icon: Sheet },
  model: { label: '모델', icon: Brain },
  api: { label: 'API', icon: Plug },
  file: { label: '파일', icon: FileText }
}
const typeOf = (item) => TYPES[item.type] || TYPES.dataset

/* 컬럼 값 형식. 아이콘만 보이고 화면 읽기 프로그램에는 이름을 읽어 준다 */
const FIELD_TYPES = {
  number: { label: '숫자', icon: Hash },
  text: { label: '문자', icon: Type },
  date: { label: '날짜', icon: Calendar },
  boolean: { label: '참거짓', icon: ToggleLeft },
  json: { label: 'JSON', icon: Braces },
  geo: { label: '위치', icon: MapPin }
}
const fieldOf = (f) => FIELD_TYPES[f.type] || FIELD_TYPES.text

/* fieldCount 를 주면 전체 컬럼 수로 보고, 없으면 fields 길이로 남은 수를 센다 */
const moreFields = (item) => {
  const shown = Math.min(item.fields?.length ?? 0, props.maxFields)
  return (item.fieldCount ?? item.fields?.length ?? 0) - shown
}

const ownerInitials = (item) =>
  item.owner.initials ||
  Array.from(item.owner.name || '')
    .slice(0, 1)
    .join('')

const TITLE_LINK =
  'p-0 border-none bg-transparent text-inherit text-left no-underline cursor-pointer after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-focus-ring'

const titleAttrs = (item) => (item.href ? { href: item.href } : { type: 'button' })

/* 링크면 브라우저가 이동을 맡는다. 버튼이면 호출부가 상세 열기를 처리하도록 항목을 넘긴다 */
function onTitle(item) {
  if (!item.href) emit('open', item)
}
</script>
