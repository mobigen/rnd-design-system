<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AGantt

Gantt는 여러 항목의 수행 기간을 같은 시간 축 위에 막대로 놓아 비교하는 일정 차트입니다.

- 분류: 데이터 보여 주기
- 관련: [ADataTable](ADataTable.md), [AProgress](AProgress.md), [AStepper](AStepper.md)

## 쓰는 경우

- 과제, 사업, 계약처럼 기간이 있는 항목 여러 개를 같은 시간 축에서 비교하는 경우
- 단계평가, 최종평가, 마감 같은 시점이 기간 안의 어디에 있는지 보여 주는 경우
- 대시보드에서 "지금 어느 항목이 어디쯤인가"를 한눈에 보여 주는 경우

## 쓰지 않는 경우

- 한 작업의 진행률만 보여 줄 때 → AProgress
- 순서가 정해진 단계 중 현재 단계를 보여 줄 때 → AStepper
- 날짜를 비교할 필요 없이 항목을 정렬해서 볼 때 → ADataTable 의 날짜 열
- 시간에 따른 수치 변화(추이) → 차트. 아직 없으므로 choosing.md 의 "아직 없는 것" 을 따른다

## 규칙

- `ariaLabel` 을 준다("과제 일정").
- 날짜는 `'YYYY-MM-DD'` 문자열로 준다. `new Date('2025-01-01')` 처럼 문자열을 Date 로 바꿔 넘기지 않는다(시간대 때문에 하루 밀릴 수 있다).
- `tone` 은 일정이 늦어진 항목에만 준다. 정상 항목에는 주지 않는다.
- 다음 일정의 D-day, 상태 배지처럼 행마다 붙는 정보는 `aside` 슬롯에 넣는다. 늦어진 항목만 ABadge, 나머지는 `text-sm text-text-secondary` 글자로 둔다.
- 항목은 10개 안팎까지 둔다. 더 많으면 필터를 두거나 ADataTable 로 바꾼다.
- 카드 안에 넣을 때는 카드 폭을 화면 전체로 준다. 좁은 칸(그리드 1/3 등)에 넣지 않는다.

## 타입

```ts
interface AGanttProps {
  /** 막대 목록. { id, label, description, start, end, tone, milestones: [{ date, label }] }. 날짜는 'YYYY-MM-DD' 또는 Date */
  items?: RndGanttItem[]
  /** 축의 시작. 비우면 가장 이른 start 가 속한 해의 1월 1일 */
  from?: string | Date | null
  /** 축의 끝. 비우면 가장 늦은 end 가 속한 해의 다음 해 1월 1일 */
  to?: string | Date | null
  /** 오늘 선의 위치. 비우면 실제 오늘. 축 밖이면 그리지 않는다 */
  today?: string | Date | null
  /** 눈금 단위. auto 는 기간이 2년 이상이면 year, 아니면 month */
  unit?: 'auto' | 'year' | 'month'
  /** 막대 위 범례를 보일지 */
  legend?: boolean
  /** 범례에서 시점 표시(마름모)를 부르는 이름 */
  milestoneLabel?: string
  ariaLabel?: string
}

interface AGanttSlots {
  label?: (props: { item: RndGanttItem }) => any
  aside?: (props: { item: RndGanttItem }) => any
}

/** Gantt 막대 한 줄 */
interface RndGanttItem {
  id?: string | number
  label: string
  description?: string
  /** 'YYYY-MM-DD' 또는 Date */
  start: string | Date
  /** 'YYYY-MM-DD' 또는 Date */
  end: string | Date
  /** 지난 기간 막대 색. 일정이 늦어진 항목만 지정한다 */
  tone?: 'warning' | 'danger'
  milestones?: RndGanttMilestone[]
  [key: string]: any
}

/** Gantt 막대의 시점 표시 (평가, 마감) */
interface RndGanttMilestone {
  /** 'YYYY-MM-DD' 또는 Date */
  date: string | Date
  label: string
}
```

## 예시

```vue
<script setup>
import { AGantt, ABadge } from '@mobigen/rnd-design-system'

const projects = [
  {
    id: 1,
    label: '멀티모달 공공문서 이해 모델',
    description: 'IITP, 2 / 4차년도',
    start: '2025-01-01',
    end: '2028-12-31',
    milestones: [{ date: '2027-01-15', label: '단계평가' }]
  },
  {
    id: 2,
    label: '의료 영상 판독 보조 AI 실증',
    description: 'KHIDI, 2 / 3차년도',
    start: '2025-07-01',
    end: '2028-06-30',
    tone: 'danger',
    milestones: [{ date: '2026-12-31', label: '중간점검' }]
  }
]
</script>

<template>
  <AGantt :items="projects" aria-label="과제 일정">
    <template #aside="{ item }">
      <ABadge v-if="item.tone" :tone="item.tone">점검 필요</ABadge>
    </template>
  </AGantt>
</template>
```

## 참고

- 날짜는 `'YYYY-MM-DD'` 문자열이나 Date 로 줍니다. 문자열은 사용자 시간대의 그날 0시로 읽습니다.
- `from`, `to` 를 비우면 가장 이른 시작이 속한 해의 1월 1일부터 가장 늦은 끝의 다음 해 1월 1일까지를 축으로 씁니다.
- `unit` 이 `auto` 면 축이 2년 이상일 때 연 단위, 그보다 짧으면 월 단위 눈금을 그립니다.
- 오늘 선은 `today` 가 축 안에 있을 때만 그립니다. 화면 캡처나 문서 예시처럼 날짜를 고정해야 하면 `today` 를 줍니다.
- `tone` 은 일정이 늦어진 항목에만 줍니다(`warning`, `danger`). 모든 항목에 색을 주면 늦어진 항목이 눈에 띄지 않습니다.
- 막대는 화면 읽기 프로그램에서 숨깁니다. 대신 행마다 기간, 지난 비율, 시점을 문장으로 붙여 읽게 합니다.
- 시점 표시(마름모)에 마우스를 올리면 이름과 날짜가 뜹니다. 중요한 시점은 `aside` 슬롯에 D-day 로 함께 적습니다.
- 이름 칸은 256px, `aside` 칸은 128px 로 고정입니다. 이름이 길면 말줄임으로 자릅니다.
- 넓은 화면을 전제로 합니다. 너비가 768px 보다 좁은 화면에서는 목록이나 표로 대신 보여 줍니다.
