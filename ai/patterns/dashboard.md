<!-- 생성 파일: npm run build:ai. 원본은 ai-src/patterns, docs/.vitepress/theme/demos/patterns -->

# 대시보드

핵심 지표, 먼저 확인할 항목, 일정을 한 화면에 모아 현황을 보는 화면의 기준 예시다. 새 화면은 이 구성과 코드에서 시작하고, 데이터와 문구만 바꾼다.

## 쓰는 경우

- 과제 현황, 운영 현황, 데이터 품질 현황처럼 숫자와 판단을 함께 보는 화면
- 여러 항목 중 지금 손봐야 할 것을 골라 보여 주는 화면

## 화면 구성

1. 바깥: `flex flex-col gap-12 px-(--layout-margin) py-8 bg-bg-surface`
2. 페이지 헤더: 제목 `h1 text-3xl font-bold`, 아래에 기준일과 건수 `text-base text-text-secondary`, 오른쪽에 범위 `ASegmentedControl` 과 보조 버튼
3. 핵심 지표 줄: `grid grid-cols-4 border-y border-border-subtle`. 칸 사이는 `border-l` 로 나누고 칸마다 `py-6 px-8`
4. 먼저 확인할 항목: 소제목 `h2 text-lg font-semibold` 아래 `ul`. 행마다 상태 `ABadge`, 이름, 판단 문장, `ghost` 버튼, 행 사이 `border-b`
5. 일정: 소제목 아래 `AGantt`. 행 오른쪽 `aside` 슬롯에 다음 일정 D-day

## 규칙

- 지표 칸: 이름 `text-sm text-text-secondary`, 값 `text-3xl font-bold tabular-nums`, 아래에 판단 문장 한 줄("계획 69%보다 5%p 낮음").
- 판단 문장의 색은 상태 의미일 때만 `text-status-*-text` 를 쓴다. 나머지는 `text-text-secondary` 다.
- 증감을 보일 때는 색만으로 나타내지 않는다. `TrendingUp`/`TrendingDown` 아이콘(16)과 부호를 함께 쓴다.
- 계획 대비 실적은 얇은 막대(`h-1.5 rounded-full`)에 계획 위치를 세로 눈금(`w-0.5 bg-text-primary`)으로 겹쳐 보인다. 막대는 `aria-hidden="true"` 이고 수치는 글자로도 쓴다.
- "먼저 확인할 항목" 은 조건(계획보다 10%p 넘게 낮음, 14일 안 마감)을 코드에 적고 걸러 낸다. 전체 목록을 다시 보여 주지 않는다.
- 일정은 `AGantt` 를 쓰고 늦어진 항목에만 `tone` 을 준다. 정상 항목의 D-day 는 글자, 늦어진 항목만 `ABadge` 다.
- 범주 차트가 필요하면 색은 `--color-viz-1` 부터 순서대로 쓴다. 동적으로 고르는 클래스는 문자열 전체를 배열에 적는다(`'bg-(--color-viz-1)'`).
- 범위를 바꿔 다시 불러오는 동안 값 자리에 `ASkeleton` 을 두고 지표 줄에 `aria-busy` 를 준다.

## 흔한 실수

- 지표마다 카드 상자를 만들어 늘어놓는다 → 지표 줄 하나를 구분선으로 나눈다.
- 지표 칸마다 다른 색 배경, 그라데이션, 큰 아이콘을 깐다.
- 숫자만 보이고 그 숫자가 좋은지 나쁜지 쓰지 않는다.
- 모든 행에 상태 배지를 붙여 문제 있는 행이 눈에 띄지 않는다.
- 상태 색(`status-*`)을 범주 구분에 쓴다 → 범주는 `viz` 색이다.

## 코드

예시 데이터는 서버에서 받은 값으로 바꾼다. 문서 사이트의 같은 이름 페이지(`/patterns/dashboard`)에서 실제로 그려진 모습을 볼 수 있다.

```vue
<script setup>
// 대시보드: 기준일이 붙은 페이지 헤더, 구분선으로 나눈 핵심 지표, 먼저 확인할 항목, 과제 일정(AGantt)
// 상자(카드)를 늘어놓지 않고 글자 크기와 여백으로 위계를 만든다. 숫자 옆에는 판단 문장을 붙인다
import { computed, ref, watch } from 'vue'
import { ABadge, AButton, AGantt, ASegmentedControl, ASkeleton } from '@mobigen/rnd-design-system'

// 예시 데이터. 실제 화면에서는 서버에서 받는다
const projects = [
  {
    id: 1,
    label: '멀티모달 공공문서 이해 모델 개발',
    agency: 'IITP',
    year: '2 / 4차년도',
    start: '2025-01-01',
    end: '2028-12-31',
    spend: 71,
    plan: 70,
    next: { label: '단계평가', date: '2027-01-14', due: 23 }
  },
  {
    id: 2,
    label: '제조 설비 이상 탐지 플랫폼',
    agency: 'KEIT',
    year: '3 / 3차년도',
    start: '2024-04-01',
    end: '2027-03-31',
    spend: 52,
    plan: 78,
    next: { label: '최종평가', date: '2027-02-01', due: 41 }
  },
  {
    id: 3,
    label: '공공 데이터 품질 자동 진단',
    agency: 'NIA',
    year: '1 / 2차년도',
    start: '2026-04-01',
    end: '2028-03-31',
    spend: 38,
    plan: 40,
    next: { label: '연차보고', date: '2027-02-25', due: 65 }
  },
  {
    id: 4,
    label: '의료 영상 판독 보조 AI 실증',
    agency: 'KHIDI',
    year: '2 / 3차년도',
    start: '2025-07-01',
    end: '2028-06-30',
    spend: 44,
    plan: 66,
    next: { label: '중간점검', date: '2026-12-31', due: 9 }
  },
  {
    id: 5,
    label: '음성 기반 민원 상담 에이전트',
    agency: 'NIPA',
    year: '1 / 3차년도',
    start: '2026-07-01',
    end: '2029-06-30',
    spend: 27,
    plan: 25,
    next: { label: '연차보고', date: '2027-03-20', due: 88 }
  }
]
const outputs = [
  { label: '논문', done: 9, goal: 12 },
  { label: '특허', done: 4, goal: 6 },
  { label: 'SW 등록', done: 3, goal: 3 }
]

// 집행률이 계획보다 10%p 넘게 낮거나, 다음 일정이 14일 안이면 먼저 볼 과제로 올린다
const lagging = (p) => p.plan - p.spend > 10
const urgent = (p) => p.next.due <= 14
const attention = projects.filter((p) => lagging(p) || urgent(p))

const SCOPES = [
  { value: 'all', label: '전체 과제' },
  { value: 'mine', label: '내 과제' }
]
const scope = ref('all')
// 범위를 바꾸면 다시 불러오는 동안 지표 자리에 스켈레톤을 보인다
const loading = ref(false)
watch(scope, () => {
  loading.value = true
  setTimeout(() => (loading.value = false), 600)
})

const spend = { actual: 64, plan: 69 }
const outputsDone = outputs.reduce((s, o) => s + o.done, 0)
const outputsGoal = outputs.reduce((s, o) => s + o.goal, 0)
const nearest = computed(() => [...projects].sort((a, b) => a.next.due - b.next.due)[0])

const ganttItems = projects.map((p) => ({
  ...p,
  description: `${p.agency}, ${p.year}`,
  tone: urgent(p) ? 'danger' : lagging(p) ? 'warning' : undefined,
  milestones: [{ date: p.next.date, label: p.next.label }]
}))
</script>

<template>
  <div class="flex flex-col gap-12 px-(--layout-margin) py-8 bg-bg-surface">
    <header class="flex items-end justify-between gap-6">
      <div class="flex flex-col gap-2">
        <h1 class="m-0 text-3xl font-bold text-text-primary">과제 현황</h1>
        <p class="m-0 text-base text-text-secondary">2026년 12월 22일 기준, 수행 중인 과제 {{ projects.length }}건</p>
      </div>
      <div class="flex items-center gap-2">
        <ASegmentedControl v-model="scope" :options="SCOPES" aria-label="조회 범위" size="md" />
        <AButton variant="secondary" size="md">월간 보고서 내려받기</AButton>
      </div>
    </header>

    <!-- 지표는 상자 대신 위아래 선과 세로 구분선으로 나눈다. 값이 주인공이고 틀은 거의 보이지 않게 한다 -->
    <section aria-label="핵심 지표" :aria-busy="loading || undefined" class="grid grid-cols-4 border-y border-border-subtle">
      <div class="flex flex-col gap-3 py-6 pr-8">
        <span class="text-sm text-text-secondary">사업비 집행률</span>
        <ASkeleton v-if="loading" variant="rect" width="96px" height="36px" />
        <template v-else>
          <span class="text-3xl font-bold tabular-nums text-text-primary">{{ spend.actual }}%</span>
          <!-- 계획선(세로 눈금)을 막대 위에 겹쳐 실적과 계획의 차이를 한눈에 보이게 한다 -->
          <div class="relative h-1.5 rounded-full bg-bg-surface-hover" aria-hidden="true">
            <div class="h-full rounded-full bg-action-primary" :style="{ width: spend.actual + '%' }" />
            <div class="absolute -top-1 h-3.5 w-0.5 bg-text-primary" :style="{ left: spend.plan + '%' }" />
          </div>
          <span class="text-sm text-status-warning-text">계획 {{ spend.plan }}%보다 {{ spend.plan - spend.actual }}%p 낮음</span>
        </template>
      </div>
      <div class="flex flex-col gap-3 py-6 px-8 border-l border-border-subtle">
        <span class="text-sm text-text-secondary">성과 목표 달성</span>
        <ASkeleton v-if="loading" variant="rect" width="96px" height="36px" />
        <template v-else>
          <span class="text-3xl font-bold tabular-nums text-text-primary"
            >{{ outputsDone }}<span class="text-lg font-medium text-text-secondary"> / {{ outputsGoal }}건</span></span
          >
          <span class="text-sm text-text-secondary">{{ outputs.map((o) => `${o.label} ${o.done}/${o.goal}`).join(', ') }}</span>
        </template>
      </div>
      <div class="flex flex-col gap-3 py-6 px-8 border-l border-border-subtle">
        <span class="text-sm text-text-secondary">먼저 확인할 과제</span>
        <ASkeleton v-if="loading" variant="rect" width="96px" height="36px" />
        <template v-else>
          <span class="text-3xl font-bold tabular-nums text-status-danger-text">{{ attention.length }}건</span>
          <span class="text-sm text-text-secondary">집행 지연 또는 일정 임박</span>
        </template>
      </div>
      <div class="flex flex-col gap-3 py-6 pl-8 border-l border-border-subtle">
        <span class="text-sm text-text-secondary">가장 가까운 평가</span>
        <ASkeleton v-if="loading" variant="rect" width="96px" height="36px" />
        <template v-else>
          <span class="text-3xl font-bold tabular-nums text-text-primary">D-{{ nearest.next.due }}</span>
          <span class="text-sm text-text-secondary">{{ nearest.label }} {{ nearest.next.label }}</span>
        </template>
      </div>
    </section>

    <section aria-labelledby="attention-title" class="flex flex-col gap-4">
      <h2 id="attention-title" class="m-0 text-lg font-semibold text-text-primary">먼저 확인할 과제</h2>
      <ul class="m-0 p-0 list-none">
        <li v-for="p in attention" :key="p.id" class="flex items-center gap-6 py-4 border-b border-border-subtle">
          <ABadge :tone="urgent(p) ? 'danger' : 'warning'">{{ urgent(p) ? '일정 임박' : '집행 지연' }}</ABadge>
          <span class="flex-1 min-w-0 text-base font-medium text-text-primary truncate">{{ p.label }}</span>
          <span class="text-sm text-text-secondary"
            >집행률 {{ p.spend }}%, 계획 {{ p.plan }}%. {{ p.next.label }}까지 {{ p.next.due }}일</span
          >
          <AButton variant="ghost" size="sm">과제 열기</AButton>
        </li>
      </ul>
    </section>

    <section aria-labelledby="schedule-title" class="flex flex-col gap-4">
      <h2 id="schedule-title" class="m-0 text-lg font-semibold text-text-primary">과제 일정</h2>
      <AGantt :items="ganttItems" today="2026-12-22" milestone-label="다음 평가" aria-label="과제 일정">
        <template #aside="{ item }">
          <ABadge v-if="item.tone" :tone="item.tone">{{ item.next.label }} D-{{ item.next.due }}</ABadge>
          <span v-else class="text-sm text-text-secondary tabular-nums">{{ item.next.label }} D-{{ item.next.due }}</span>
        </template>
      </AGantt>
    </section>
  </div>
</template>
```
