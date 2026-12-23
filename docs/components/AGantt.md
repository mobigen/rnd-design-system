# Gantt

Gantt는 여러 항목의 수행 기간을 같은 시간 축 위에 막대로 놓아 비교하는 일정 차트입니다.

## State

<ClientOnly><Playground name="AGantt" /></ClientOnly>

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `items` | `[{ id, label, description, start, end, tone, milestones: [{ date, label }] }]` |
| `from` | 'YYYY-MM-DD', Date |
| `to` | 'YYYY-MM-DD', Date |
| `today` | 'YYYY-MM-DD', Date |
| `unit` | auto, year, month |
| `legend` | true, false |
| `milestoneLabel` | String |
| `ariaLabel` | String |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `label` | `{ item }` |
| `aside` | `{ item }` |

## Notes

- 날짜는 `'YYYY-MM-DD'` 문자열이나 Date 로 줍니다. 문자열은 사용자 시간대의 그날 0시로 읽습니다.
- `from`, `to` 를 비우면 가장 이른 시작이 속한 해의 1월 1일부터 가장 늦은 끝의 다음 해 1월 1일까지를 축으로 씁니다.
- `unit` 이 `auto` 면 축이 2년 이상일 때 연 단위, 그보다 짧으면 월 단위 눈금을 그립니다.
- 오늘 선은 `today` 가 축 안에 있을 때만 그립니다. 화면 캡처나 문서 예시처럼 날짜를 고정해야 하면 `today` 를 줍니다.
- `tone` 은 일정이 늦어진 항목에만 줍니다(`warning`, `danger`). 모든 항목에 색을 주면 늦어진 항목이 눈에 띄지 않습니다.
- 막대는 화면 읽기 프로그램에서 숨깁니다. 대신 행마다 기간, 지난 비율, 시점을 문장으로 붙여 읽게 합니다.
- 시점 표시(마름모)에 마우스를 올리면 이름과 날짜가 뜹니다. 중요한 시점은 `aside` 슬롯에 D-day 로 함께 적습니다.
- 이름 칸은 256px, `aside` 칸은 128px 로 고정입니다. 이름이 길면 말줄임으로 자릅니다.
- 넓은 화면을 전제로 합니다. 너비가 768px 보다 좁은 화면에서는 목록이나 표로 대신 보여 줍니다.
