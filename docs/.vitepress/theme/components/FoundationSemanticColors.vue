<template>
  <table class="sc-table table! w-full">
    <thead>
      <tr>
        <th>토큰</th>
        <th>Light</th>
        <th>Dark</th>
        <th>용도</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="t in rows" :key="t.name">
        <td>
          <code>{{ t.short }}</code>
          <div class="mt-1.5 text-2xs text-text-tertiary break-all">{{ t.utility }}</div>
        </td>
        <td v-for="mode in ['light', 'dark']" :key="mode">
          <!-- 면 색은 칸 전체를 그 색으로 칠하고, 나머지는 기본 면 위에 색 막대를 올린다 -->
          <div
            class="sc-swatch"
            :style="
              fill
                ? { background: t[mode].hex, borderColor: base[mode].border, color: readable(t[mode].hex, mode) }
                : { background: base[mode].surface, borderColor: base[mode].border, color: base[mode].label }
            "
          >
            <span v-if="!fill" class="sc-chip" :style="{ background: t[mode].hex, borderColor: base[mode].border }" />
            <span class="sc-label">{{ t[mode].label }}</span>
          </div>
        </td>
        <td class="text-sm text-text-secondary">{{ t.usage }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
/**
 * tokens/colors.json 의 Semantic 토큰을 분류별 표로 그린다. 밝은·다크 값은 현재 테마와 관계없이 둘 다 보여 준다.
 * 용도 설명은 USAGE 에 적는다. 토큰을 추가하면 여기에도 한 줄 추가한다.
 */
import { computed } from 'vue'
import colors from '../../../../tokens/colors.json'

const props = defineProps({
  /* text | background | border | icon | action | link | focus | status | tone */
  group: { type: String, required: true }
})

const GROUPS = {
  text: { source: 'Semantic / text', prefix: 'text' },
  background: { source: 'Semantic / surfaces', prefix: 'bg', fill: true },
  border: { source: 'Semantic / borders', prefix: 'border' },
  icon: { source: 'Semantic / icon', prefix: 'text' },
  action: { source: 'Semantic / action', prefix: 'bg' },
  link: { source: 'Semantic / link', prefix: 'text' },
  focus: { source: 'Semantic / focus', prefix: 'outline' },
  status: { source: 'Semantic / status' },
  tone: { source: 'Semantic / tone' }
}

const USAGE = {
  'text-primary': '제목, 본문 등 기본 글자',
  'text-secondary': '설명, 장문 본문 등 보조 글자',
  'text-tertiary': '날짜, 도움말 등 짧은 보조 정보',
  'text-disabled': '비활성 상태의 글자',
  'text-inverse': '어두운 면이나 주 색상 버튼 위의 글자',
  'text-inverse-muted': '어두운 면 위의 보조 글자',
  'bg-canvas': '페이지 바탕',
  'bg-surface': '카드, 패널, 입력창 등 기본 면',
  'bg-surface-hover': '목록 행, 메뉴 항목의 hover',
  'bg-surface-hover-subtle': '선택 카드처럼 넓은 면의 약한 hover',
  'bg-surface-hover-strong': 'hover 색 면 위의 한 단계 진한 hover (필터 칩)',
  'bg-surface-selected': '선택된 항목의 면',
  'bg-disabled': '비활성 컨트롤의 면',
  'bg-control-off': '꺼진 스위치 트랙처럼 비어 있는 컨트롤의 면',
  'bg-overlay-scrim': '다이얼로그, 시트 뒤를 덮는 막',
  'bg-elevated-1': '그림자 1단계로 띄운 면',
  'bg-elevated-2': '그림자 2단계로 띄운 면 (토스트, 선택 막대)',
  'bg-elevated-3': '그림자 3단계로 띄운 면',
  'bg-skeleton-a': '스켈레톤 로딩의 기본 면',
  'bg-skeleton-b': '스켈레톤 로딩의 반짝이는 면',
  'bg-inverse': '밝은 화면 위에 뜨는 어두운 면 (툴팁, 기본 배지)',
  'bg-inverse-strong': '가장 어두운 면',
  'border-default': '카드, 표, 팝오버처럼 영역을 둘러싸는 기본 테두리',
  'border-subtle': '영역 사이 구분선, 표와 목록의 행 사이 선, 메뉴 묶음 사이 선, 패널 머리와 바닥 선',
  'border-strong': '입력창 등 컨트롤의 테두리',
  'border-disabled': '비활성 컨트롤의 테두리',
  'border-emphasis': '선택된 카드처럼 한 단계 강조하는 테두리',
  'border-inverse': '어두운 면 위의 구분선',
  'icon-default': '기본 아이콘',
  'icon-muted': '보조 아이콘',
  'icon-disabled': '비활성 아이콘',
  'action-primary': '주 버튼, 체크박스·스위치 켜짐 등 주 색상 면',
  'action-primary-hover': '주 색상 면의 hover',
  'action-primary-active': '주 색상 면을 누른 상태',
  'action-danger': '삭제처럼 되돌릴 수 없는 동작의 버튼',
  'action-danger-hover': '위험 버튼의 hover',
  'action-secondary-bg': '보조 버튼의 면',
  'action-secondary-border': '보조 버튼의 테두리',
  'action-secondary-text': '보조 버튼의 글자',
  link: '본문 속 링크',
  'link-hover': '링크의 hover',
  'nav-bg': '앱 주 메뉴 면(사이드바, 로그인 브랜드 면). 브랜드 색은 이 면에 모은다',
  'nav-bg-active': '주 메뉴의 현재 위치 항목 면',
  'nav-border': '주 메뉴 면 안의 구분선',
  'nav-text': '주 메뉴의 기본 글자, 묶음 제목',
  'nav-text-active': '주 메뉴의 현재 위치, 올린 항목, 서비스 이름. 남색 면 위의 포커스 링',
  'nav-indicator': '주 메뉴 현재 위치 왼쪽 표시 막대',
  'timeline-elapsed': '간트 차트에서 오늘까지 지난 기간',
  'timeline-remaining': '간트 차트에서 남은 기간',
  'timeline-milestone': '간트 차트의 평가, 마감 시점 표시',
  'timeline-today': '간트 차트의 오늘 선',
  'cover-blue-from': '글 카드(AMediaCard) 파랑 표지의 시작색',
  'cover-blue-to': '글 카드(AMediaCard) 파랑 표지의 끝색',
  'cover-purple-from': '글 카드(AMediaCard) 보라 표지의 시작색',
  'cover-purple-to': '글 카드(AMediaCard) 보라 표지의 끝색',
  'cover-warm-from': '글 카드(AMediaCard) 노랑에서 분홍 표지의 시작색',
  'cover-warm-to': '글 카드(AMediaCard) 노랑에서 분홍 표지의 끝색',
  'cover-green-from': '글 카드(AMediaCard) 연두에서 청록 표지의 시작색',
  'cover-green-to': '글 카드(AMediaCard) 연두에서 청록 표지의 끝색',
  'cover-neutral-from': '글 카드(AMediaCard) 회색 표지의 시작색',
  'cover-neutral-to': '글 카드(AMediaCard) 회색 표지의 끝색',
  'focus-ring': '키보드 포커스 링',
  'focus-ring-on-primary': '주 색상 면 위의 포커스 링',
  'focus-ring-subtle': '입력창 포커스 때 테두리 바깥에 번지는 연한 링'
}

const STATUS_NAME = { success: '성공', warning: '경고', danger: '오류', info: '정보' }
const PART_NAME = { bg: '배경', text: '글자', border: '테두리' }
const TONE_NAME = {
  neutral: '중립',
  primary: '주 색상',
  blue: '파랑',
  indigo: '남색',
  purple: '보라',
  pink: '분홍',
  orange: '주황',
  yellow: '노랑',
  lime: '연두',
  teal: '청록',
  brown: '갈색'
}

const light = colors.tokens
const dark = colors.variants.find((v) => v.selector.includes('dark'))?.tokens ?? {}

/* 참조를 따라가 최종 값과, 마지막으로 거친 Primitive 이름을 구한다 */
function resolve(name, mode) {
  const tok = (mode === 'dark' && dark[name]) || light[name]
  const ref = tok.value.match(/^\{(.+)\}$/)?.[1]
  if (!ref) return { hex: tok.value, label: tok.value }
  const r = resolve(ref, mode)
  const isPrimitive = light[ref]?.group?.startsWith('Primitive')
  return { hex: r.hex, label: isPrimitive ? ref.replace(/^color-/, '') : r.label }
}

const base = {
  light: {
    surface: resolve('color-bg-surface', 'light').hex,
    border: resolve('color-border-default', 'light').hex,
    label: resolve('color-text-secondary', 'light').hex
  },
  dark: {
    surface: resolve('color-bg-surface', 'dark').hex,
    border: resolve('color-border-default', 'dark').hex,
    label: resolve('color-text-secondary', 'dark').hex
  }
}

/* 면 색 칸의 글자는 배경 밝기에 따라 고른다 */
function readable(hex, mode) {
  const h = hex.slice(1, 7)
  if (h.length < 6) return base[mode].label
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
  const alpha = hex.length === 9 ? parseInt(hex.slice(7), 16) / 255 : 1
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) * alpha + (mode === 'dark' ? 30 : 255) * (1 - alpha)
  return lum > 140 ? '#5f646a' : '#d0d3d7'
}

function usageOf(short) {
  if (USAGE[short]) return USAGE[short]
  const solid = short.match(/^status-(\w+)-solid$/)
  if (solid) return `${STATUS_NAME[solid[1]]} 상태의 진행 막대, 상태 점 등 채움`
  /* 넓은 면(알림)은 옅은 bg, 작은 면(배지)은 한 단계 진한 bg-strong 을 쓴다 */
  const strong = short.match(/^status-(\w+)-bg-strong$/)
  if (strong) return `${STATUS_NAME[strong[1]]} 상태 배지처럼 작은 면`
  const s = short.match(/^status-(\w+)-(bg|text|border)$/)
  if (s) return `${STATUS_NAME[s[1]]} 상태 알림·배지의 ${PART_NAME[s[2]]}`
  const t = short.match(/^tone-(\w+)-(bg|text)$/)
  if (t) return `분류용 배지·태그의 ${TONE_NAME[t[1]] ?? t[1]} ${PART_NAME[t[2]]}`
  return ''
}

function utilityOf(short, prefix) {
  const p =
    short.endsWith('-bg') || short.endsWith('-bg-strong') || short.endsWith('-solid')
      ? 'bg'
      : short.endsWith('-border')
        ? 'border'
        : short.endsWith('-text')
          ? 'text'
          : (prefix ?? 'text')
  return `${p}-${short}`
}

const cfg = computed(() => GROUPS[props.group])
const fill = computed(() => !!cfg.value?.fill)
const rows = computed(() =>
  Object.entries(light)
    .filter(([, t]) => t.group?.startsWith(cfg.value.source))
    .map(([name]) => {
      const short = name.replace(/^color-/, '')
      return {
        name,
        short,
        utility: utilityOf(short, cfg.value.prefix),
        usage: usageOf(short),
        light: resolve(name, 'light'),
        dark: resolve(name, 'dark')
      }
    })
)
</script>

<style scoped>
/* 분류마다 표가 따로 있어도 열 위치가 같도록 폭을 고정한다 */
.sc-table {
  table-layout: fixed;
}
.sc-table td {
  vertical-align: middle;
}
.sc-table th:nth-child(1) {
  width: 30%;
}
.sc-table th:nth-child(2),
.sc-table th:nth-child(3) {
  width: 21%;
}
.sc-swatch {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid;
  border-radius: var(--radius-lg, 10px);
}
.sc-chip {
  width: 44px;
  height: 18px;
  border: 1px solid;
  border-radius: var(--radius-sm, 4px);
}
.sc-label {
  font-size: var(--text-2xs-size);
  font-weight: 600;
  white-space: nowrap;
}
</style>
