# Description List

Description List는 항목 이름과 값을 짝지어 늘어놓는 읽기 전용 목록입니다.

## State

<ClientOnly><Playground name="ADescriptionList" /></ClientOnly>

## Code

```vue
<script setup>
import { ABadge, ADescriptionList } from '@mobigen/rnd-design-system'

const items = [
  { label: '과제 번호', value: 'RS-2025-01021' },
  { label: '상태', value: '진행 중', key: 'status' },
  { label: '수행 기간', value: '2025-04-01 ~ 2028-12-31' },
  { label: '공동 기관', value: '' },
  { label: '과제 요약', value: '멀티모달 공공문서 이해 모델을 개발한다.', span: 2 }
]
</script>

<template>
  <ADescriptionList :items="items" :columns="2">
    <template #value="{ item }">
      <ABadge v-if="item.key === 'status'" tone="primary">{{ item.value }}</ABadge>
      <template v-else>{{ item.value || '-' }}</template>
    </template>
  </ADescriptionList>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `items` | `{ label, value, key?, span? }` 배열 (필수) |
| `columns` | 1, 2, 3, 4 |
| `layout` | horizontal, vertical |
| `emptyText` | String |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `value` | `{ item }` |

## Notes

- HTML `dl`, `dt`, `dd` 로 그립니다. 화면 읽기 프로그램이 라벨과 값을 짝지어 읽습니다.
- `horizontal` 은 라벨 폭이 112px 로 고정이라 열마다 값의 시작 위치가 맞습니다. 라벨이 길면 줄이 바뀝니다.
- `vertical` 은 라벨 위, 값 아래이며 값 글자가 한 단계 큽니다. 상세 화면의 기본 정보처럼 값이 주인공일 때 씁니다.
- 값이 `null`, `undefined`, 빈 글자면 `emptyText` 를 흐린 글자로 보입니다. `value` 슬롯을 쓰면 빈 값 처리도 슬롯이 맡습니다.
- `span` 은 `columns` 보다 클 수 없습니다. 넘으면 `columns` 로 줄입니다.
