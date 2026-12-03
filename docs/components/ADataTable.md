# Data Table

Data Table은 데이터를 행과 열로 정리해 보여 주는 표입니다. 주로 파일 목록, 작업 이력, 사용자 목록처럼 같은 형식의 항목을 비교해서 봐야 할 때 사용됩니다. 행 하나를 골라 상세 정보 화면과 함께 쓰거나, 여러 행을 골라 한꺼번에 처리하는 화면에 쓸 수 있습니다.

## State

<ClientOnly><Playground name="ADataTable" /></ClientOnly>

## Examples

<Demo name="ADataTable" />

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

여러 행을 골라 ASelectionBar 로 한꺼번에 처리하는 예입니다.

```vue
<script setup>
import { ref } from 'vue'
import { ADataTable, ASelectionBar, AButton } from '@mobigen/rnd-design-system'

const checked = ref([])
const columns = [
  { key: 'name', label: '파일명' },
  { key: 'size', label: '크기', align: 'right' }
]
const rows = [
  { id: 1, name: '분기 보고서', size: '1.2MB' },
  { id: 2, name: '회의록', size: '340KB' }
]
</script>

<template>
  <ADataTable
    v-model="checked"
    multiple
    aria-label="파일 목록"
    :row-select-label="(row) => `${row.name} 선택`"
    :columns="columns"
    :rows="rows"
  />
  <ASelectionBar :count="checked.length" clear-label="선택 해제" @clear="checked = []">
    <AButton variant="primary">다운로드</AButton>
  </ASelectionBar>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `columns` | `Array` (`{ key, label, width, align, wrap }[]`) (필수) |
| `rows` | `Array` (`{ id, ...cells }[]`) (필수) |
| `modelValue` | String, Number, Array (`multiple` 일 때 `id` 배열) |
| `multiple` | true, false |
| `selectAllLabel` | String (기본 `전체 선택`) |
| `rowSelectLabel` | String, Function (`(row) => string`, 기본 `행 선택`) |
| `density` | compact, comfortable, spacious |
| `selectable` | true, false |
| `deselectable` | true, false |
| `emptyText` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 행의 `id` 또는 `null`. `multiple` 이면 `id` 배열 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `cell-<key>` | `{ row, value }` |
| `header-<key>` | `{ column }` |
| `empty` | 없음 |

## Notes

- 밀도별 행 높이는 최소 높이다. 셀 슬롯에 이름과 이메일처럼 두 줄을 넣으면 행이 내용에 맞춰 늘어난다.
- 열의 `wrap`을 `true`로 주면 긴 글을 말줄임하지 않고 여러 줄로 보여 준다.
- 셀 슬롯 안의 `button`, `a`, `input`, `select`, `textarea`, `label`, `[role=button]`, `[role=checkbox]`을 클릭하면 행 선택이 바뀌지 않는다. 그 요소에서 발생한 키 입력(Enter, Space, 방향키)도 표가 가로채지 않는다.
- `multiple`을 켜면 맨 앞에 체크박스 열이 생기고 `v-model`은 `id` 배열이 된다. 행 클릭, Space, Enter는 그 행의 선택을 켜고 끈다. 방향키 이동과 Tab 정지는 단일 선택과 같고, 행 체크박스는 Tab 으로 멈추지 않는다.
- 헤더 체크박스는 지금 `rows`에 있는 행만 모두 고르거나 푼다. 다른 쪽에서 고른 `id`는 배열에 그대로 남는다. 일부만 골랐으면 가로선(indeterminate)으로 보인다.
- 체크박스의 접근성 이름은 `selectAllLabel`과 `rowSelectLabel`로 바꾼다. 행마다 구분되도록 `rowSelectLabel`에 `` (row) => `${row.name} 선택` `` 처럼 함수를 넘기는 편이 좋다.
- `selectable`이 `false`면 `multiple`은 무시한다. `multiple`에서 `deselectable`은 쓰이지 않는다.
- 행의 `key`와 선택 값으로 `row.id`를 쓴다. `id`가 없거나 중복되면 선택과 포커스가 올바르게 동작하지 않는다.
