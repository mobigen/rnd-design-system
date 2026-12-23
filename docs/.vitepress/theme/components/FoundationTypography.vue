<template>
  <!-- 첫 화면 견본: 위계별 크기를 한 카드에 겹쳐 보여 준다 -->
  <div v-if="kind === 'hero'" class="ft-card my-8 overflow-hidden px-8 py-10 sm:px-14 sm:py-14">
    <p class="m-0! text-3xl font-bold text-text-primary">
      <span class="text-action-primary">데이터로</span> 일하는 방식을<br />하나의 기준으로
    </p>
    <p class="m-0! mt-5! text-md text-text-secondary">국책 과제의 웹 화면은 같은 글꼴과 같은 크기 단계를 씁니다.</p>
    <p class="m-0! mt-2! text-sm text-text-tertiary">제목, 본문, 보조 설명이 단계마다 정해진 줄 높이와 굵기를 가집니다.</p>
  </div>

  <!-- 서체 견본 -->
  <div v-else-if="kind === 'typeface'" class="ft-card ft-grid my-6 flex flex-wrap items-end justify-center gap-x-12 gap-y-6 px-6 py-10">
    <div v-for="(f, i) in faces" :key="f.name" class="flex flex-col items-center gap-3">
      <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-action-primary">
        <span class="inline-flex size-4 items-center justify-center rounded-full bg-action-primary text-2xs text-text-inverse">{{
          i + 1
        }}</span>
        {{ f.name }}
      </span>
      <span class="text-[40px] leading-none font-semibold text-text-primary" :style="{ fontFamily: f.family }">{{ f.sample }}</span>
      <!-- 서체마다 쓰는 곳과 불러오는 방법을 짧은 표시로 붙인다 -->
      <span class="text-xs text-text-secondary">{{ f.use }}</span>
      <span class="flex flex-wrap justify-center gap-1">
        <span
          v-for="tag in f.tags"
          :key="tag"
          class="rounded-full border border-border-default bg-bg-surface px-2 py-0.5 text-2xs text-text-tertiary"
          >{{ tag }}</span
        >
      </span>
    </div>
  </div>

  <!-- 토큰 이름 구조 -->
  <div v-else-if="kind === 'anatomy'" class="ft-card ft-grid my-6 flex items-start justify-center gap-3 px-6 py-10 sm:gap-5">
    <template v-for="(p, i) in anatomy" :key="p.label">
      <span v-if="i > 0" class="pt-3 text-2xl font-semibold text-text-tertiary">-</span>
      <div class="flex flex-col items-center gap-2">
        <span class="rounded-lg bg-bg-canvas px-4 py-2 text-2xl font-semibold text-text-primary sm:text-3xl">{{ p.part }}</span>
        <span class="text-2xs font-medium text-action-primary">{{ p.label }}</span>
      </div>
    </template>
  </div>

  <!-- 크기 단계 표 -->
  <div v-else-if="kind === 'scale'">
    <table class="table! w-full">
      <thead>
        <tr>
          <th>이름</th>
          <th>쓰는 곳</th>
          <th>크기</th>
          <th>줄 높이</th>
          <th>기본 굵기</th>
          <th>견본</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="s in steps" :key="s.step">
          <td class="font-semibold text-text-primary whitespace-nowrap">text-{{ s.step }}</td>
          <td class="whitespace-nowrap">{{ roleOf[s.step] }}</td>
          <td>{{ s.size }}</td>
          <td class="whitespace-nowrap">{{ s.line }} ({{ s.linePx }}px)</td>
          <td class="whitespace-nowrap">{{ weightName[s.weight] }} ({{ s.weight }})</td>
          <td class="text-text-primary whitespace-nowrap" :style="{ fontSize: s.size, lineHeight: s.line, fontWeight: s.weight }">
            가나다 Aa 12
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- 굵기 -->
  <div v-else-if="kind === 'weight'" class="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
    <div v-for="w in weights" :key="w.value" class="ft-card flex flex-col gap-3 px-5 py-5">
      <span class="text-3xl text-text-primary" :style="{ fontWeight: w.value }">가 Aa</span>
      <div class="flex flex-col gap-0.5">
        <code class="self-start text-2xs!">{{ w.cls }}</code>
        <span class="text-2xs text-text-tertiary">{{ w.label }} · {{ w.value }}</span>
      </div>
    </div>
  </div>

  <!-- 사용 예 -->
  <div v-else-if="kind === 'usage'" class="my-6 grid gap-x-5 gap-y-8 sm:grid-cols-2">
    <div v-for="u in usage" :key="u.title" class="flex flex-col">
      <div
        class="flex h-44 items-center justify-center rounded-t-xl border border-b-0 border-border-default bg-bg-canvas px-6"
        :class="u.ok ? '' : 'opacity-80'"
      >
        <!-- 위계 -->
        <div v-if="u.demo === 'hierarchy'" class="w-full max-w-64 rounded-lg border border-border-default bg-bg-surface p-4">
          <p class="m-0! text-2xs font-medium text-action-primary">데이터셋</p>
          <p class="m-0! mt-1! text-lg font-semibold text-text-primary">대기질 측정 자료</p>
          <p class="m-0! mt-1! text-sm text-text-secondary">2024년 시간 단위 측정값입니다.</p>
          <p class="m-0! mt-3! text-xs text-text-tertiary">수정 2026-11-30</p>
        </div>
        <!-- 임의 크기 -->
        <div v-else-if="u.demo === 'arbitrary'" class="flex flex-col gap-1.5">
          <code class="text-xs! line-through decoration-status-danger-text">text-[15px]</code>
          <code class="text-xs! line-through decoration-status-danger-text">leading-[22px]</code>
          <code class="text-xs!">text-base</code>
        </div>
        <!-- 작은 글자 본문 -->
        <div v-else-if="u.demo === 'small'" class="w-full max-w-64 rounded-lg border border-border-default bg-bg-surface p-4">
          <p class="m-0! text-md font-semibold text-text-primary">개인정보 수집 안내</p>
          <p class="m-0! mt-2! text-2xs leading-snug text-text-tertiary">
            수집한 정보는 과제 수행 기간 동안 보관하며 종료 후 지체 없이 파기합니다. 동의를 거부할 수 있으나 일부 기능을 쓸 수 없습니다.
          </p>
        </div>
        <!-- 색 대비 -->
        <div v-else-if="u.demo === 'contrast'" class="flex flex-col gap-2">
          <div v-for="c in contrast" :key="c.cls" class="flex items-center gap-3">
            <code class="text-xs!">{{ c.cls }}</code>
            <span class="text-xs font-medium" :class="c.pass ? 'text-status-success-text' : 'text-status-danger-text'">{{ c.ratio }}</span>
          </div>
        </div>
      </div>
      <div class="h-0.5" :class="u.ok ? 'bg-action-primary' : 'bg-status-danger-text'" />
      <p class="m-0! mt-4! text-md font-semibold" :class="u.ok ? 'text-action-primary' : 'text-status-danger-text'">
        {{ u.ok ? 'Do' : "Don't" }}
      </p>
      <p class="m-0! mt-1! text-sm text-text-secondary">{{ u.title }}</p>
    </div>
  </div>
</template>

<script setup>
import typography from '../../../../tokens/typography.json'

defineProps({
  /* hero | typeface | anatomy | scale | weight | usage */
  kind: { type: String, default: 'scale' }
})

const t = typography.tokens
const steps = Object.keys(t)
  .filter((k) => k.endsWith('-size'))
  .map((k) => k.match(/^text-(.+)-size$/)[1])
  .map((step) => {
    const size = t[`text-${step}-size`].value
    const line = t[`text-${step}-line`].value
    return { step, size, line, linePx: Math.round(parseFloat(size) * parseFloat(line) * 10) / 10, weight: t[`text-${step}-weight`].value }
  })
  .reverse()

const weightName = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' }

const weights = [
  { value: 400, label: 'Regular', cls: 'font-normal' },
  { value: 500, label: 'Medium', cls: 'font-medium' },
  { value: 600, label: 'SemiBold', cls: 'font-semibold' },
  { value: 700, label: 'Bold', cls: 'font-bold' }
]

const faces = [
  {
    name: 'Pretendard',
    family: t['font-family-sans'].value,
    sample: '가나AB12',
    use: '한글, 영문, 숫자, 제목부터 본문까지',
    tags: ['400 · 500 · 600 · 700 포함', '따로 설치 안 함', '로딩 전 시스템 서체']
  },
  {
    name: 'Monospace',
    family: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    sample: 'fn()',
    use: '코드, 토큰 이름',
    tags: ['운영체제 고정폭 서체', '웹폰트 없음']
  }
]

/* 단계별로 쓰는 곳. 표에서 크기와 함께 보여 준다 */
const roleOf = {
  '3xl': '페이지 제목',
  '2xl': '페이지 제목',
  xl: '섹션 제목',
  lg: '카드, 대화상자 제목',
  md: '카드, 대화상자 제목',
  base: '본문, 버튼, 입력',
  sm: '보조 설명',
  xs: '표 머리글, 배지',
  '2xs': '캡션'
}

const anatomy = [
  { part: 'text', label: '토큰' },
  { part: 'base', label: '단계' },
  { part: 'size', label: '속성 (size · line · weight)' }
]

/* 흰 배경(bg-surface) 기준 대비. 본문은 4.5:1 이상이어야 한다 */
const contrast = [
  { cls: 'text-text-primary', ratio: '13.66 : 1', pass: true },
  { cls: 'text-text-secondary', ratio: '5.96 : 1', pass: true },
  { cls: 'text-text-tertiary', ratio: '3.92 : 1', pass: false }
]

const usage = [
  { ok: true, demo: 'hierarchy', title: '제목, 본문, 보조 설명을 단계로 구분합니다. 크기와 색을 함께 낮춰 위계를 만듭니다.' },
  {
    ok: true,
    demo: 'contrast',
    title:
      '긴 본문에는 text-primary 나 text-secondary 를 씁니다. text-tertiary 는 밝은 테마의 흰 배경에서 대비가 4.5:1 에 못 미치므로 한두 줄 보조 설명이나 날짜처럼 짧은 정보에만 씁니다.'
  },
  { ok: false, demo: 'arbitrary', title: '임의 크기와 줄 높이를 쓰지 않습니다. 필요한 값이 없으면 토큰 추가 절차를 따릅니다.' },
  { ok: false, demo: 'small', title: 'text-xs, text-2xs 로 여러 줄 본문을 쓰지 않습니다. 표 머리글, 배지, 캡션처럼 짧은 글에만 씁니다.' }
]
</script>

<style scoped>
.ft-card {
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-xl, 12px);
  background: var(--color-bg-surface);
}
/* 서체·토큰 구조 카드의 모눈 배경 */
.ft-grid {
  --ft-line: color-mix(in srgb, var(--color-border-default) 30%, transparent);
  background-image: linear-gradient(var(--ft-line) 1px, transparent 1px), linear-gradient(90deg, var(--ft-line) 1px, transparent 1px);
  background-size: 24px 24px;
  background-position: -1px -1px;
  border-color: var(--ft-line);
}
</style>
