# Data Table

Data Table은 데이터를 행과 열로 정리해 보여 주는 표입니다. 주로 파일 목록, 작업 이력, 사용자 목록처럼 같은 형식의 항목을 비교해서 봐야 할 때 사용됩니다. 행을 누르면 그 행 하나가 선택되어, 선택한 항목의 상세 정보를 보여 주는 화면과 함께 쓸 수 있습니다.

## State

<ClientOnly><Playground name="ADataTable" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ADataTable } from '@mobigen/rnd-design-system'

const selectedRow = ref(3)
const columns = [
  { key: 'status', label: 'Status' },
  { key: 'email', label: 'Email' },
  { key: 'amount', label: 'Amount' }
]
const rows = [
  { id: 1, status: 'Success', email: 'user1@example.com', amount: '$316.00' },
  { id: 2, status: 'Processing', email: 'user2@example.com', amount: '$242.00' },
  { id: 3, status: 'Selected', email: 'user3@example.com', amount: '$837.00' }
]
</script>

<template>
  <ADataTable v-model="selectedRow" :columns="columns" :rows="rows" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `columns` | `Array` (`{ key, label, width, align }[]`) (필수) |
| `rows` | `Array` (`{ id, ...cells }[]`) (필수) |
| `modelValue` | String, Number |
| `density` | compact, comfortable, spacious |
| `selectable` | true, false |
| `deselectable` | true, false |
| `emptyText` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 행의 `id` 또는 `null` |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `cell-<key>` | `{ row, value }` |
| `header-<key>` | `{ column }` |
| `empty` | 없음 |

## Notes

- 셀 슬롯 안의 `button`, `a`, `input`, `select`, `textarea`, `[role=button]`을 클릭하면 행 선택이 바뀌지 않는다. 그 요소에서 발생한 키 입력(Enter, Space, 방향키)도 표가 가로채지 않는다.
- 행의 `key`와 선택 값으로 `row.id`를 쓴다. `id`가 없거나 중복되면 선택과 포커스가 올바르게 동작하지 않는다.
