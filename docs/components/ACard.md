# Card

Card는 관련된 내용을 테두리 안에 한 덩어리로 묶어 보여 주는 컨테이너입니다.

## State

<ClientOnly><Playground name="ACard" /></ClientOnly>

## Code

```vue
<script setup>
import { ACard, ABadge, AButton, AProgress } from '@mobigen/rnd-design-system'

const projects = [
  { id: 1, name: '공공문서 이해 모델', agency: 'IITP', rate: 64, status: '진행 중', tone: 'info' },
  { id: 2, name: '설비 이상 탐지', agency: 'KEIT', rate: 38, status: '집행 지연', tone: 'warning' },
  { id: 3, name: '판독 보조 AI', agency: 'KHIDI', rate: 91, status: '정산 중', tone: 'success' }
]
</script>

<template>
  <div class="grid grid-cols-3 gap-4">
    <ACard v-for="p in projects" :key="p.id" width="100%" :title="p.name" :description="p.agency">
      <div class="flex flex-col gap-2">
        <div class="flex justify-between text-sm text-text-secondary">
          <span>집행률</span>
          <span class="tabular-nums">{{ p.rate }}%</span>
        </div>
        <AProgress :value="p.rate" :aria-label="`${p.name} 집행률`" />
      </div>
      <template #footer>
        <ABadge :tone="p.tone" size="sm">{{ p.status }}</ABadge>
        <AButton variant="ghost" size="sm">자세히</AButton>
      </template>
    </ACard>
  </div>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `title` | String |
| `description` | String |
| `width` | String |
| `elevation` | 0, 1, 2, 3 |
| `footerAlign` | between, end, start |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |
| `header` | 없음 |
| `footer` | 없음 |

## Notes

- 화면 안에 놓이는 묶음이다. 화면 위에 띄워 확인이나 입력을 받으려면 `ADialog` 를 쓴다. 카드 안에 확인과 취소 버튼만 두면 대화상자와 구분되지 않는다.
- 제목은 `text-base` 로 대화상자 제목(`text-lg`)보다 작다. 페이지에 놓는 카드는 `elevation` 을 0 으로 둔다.
- `width`는 인라인 `style`로 적용된다. 호출부의 `class`로 준 너비(`w-full` 등)보다 우선하므로 폭을 바꾸려면 `width` prop을 써야 한다.
