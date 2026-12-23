# Data Table

Data Table은 데이터를 행과 열로 정리해 보여 주는 표입니다.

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
    <AButton variant="secondary">다운로드</AButton>
  </ASelectionBar>
</template>
```

사람 열은 셀 슬롯에 이니셜 아바타와 이름을 나란히 둡니다.

```vue
<template #cell-name="{ row }">
  <div class="flex items-center gap-2.5 min-w-0">
    <AAvatar :initials="row.name.slice(0, 1)" size="md" aria-hidden="true" />
    <div class="flex flex-col min-w-0">
      <span class="truncate">{{ row.name }}</span>
      <span class="truncate text-xs text-text-tertiary">{{ row.email }}</span>
    </div>
  </div>
</template>
```

정렬할 열에 `sortable` 을 주고, `v-model:sort` 값으로 행을 정렬해 넘깁니다.

```vue
<script setup>
import { ref, computed } from 'vue'

const sort = ref({ key: 'updatedAt', direction: 'desc' })
const columns = [
  { key: 'name', label: '이름', sortable: true },
  { key: 'updatedAt', label: '수정일', width: '120px', sortable: true }
]
const sorted = computed(() => {
  if (!sort.value) return rows
  const { key, direction } = sort.value
  const sign = direction === 'asc' ? 1 : -1
  return [...rows].sort((a, b) => String(a[key]).localeCompare(String(b[key])) * sign)
})
</script>

<template>
  <ADataTable v-model:sort="sort" :columns="columns" :rows="sorted" :selectable="false" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `columns` | `Array` (`{ key, label, width, align, wrap, sortable }[]`) (필수) |
| `rows` | `Array` (`{ id, ...cells }[]`) (필수) |
| `modelValue` | String, Number, Array (`multiple` 일 때 `id` 배열) |
| `multiple` | true, false |
| `selectAllLabel` | String (기본 `전체 선택`) |
| `rowSelectLabel` | String, Function (`(row) => string`, 기본 `행 선택`) |
| `density` | compact, comfortable, spacious |
| `selectable` | true, false |
| `deselectable` | true, false |
| `emptyText` | String |
| `sort` | `{ key, direction: 'asc' \| 'desc' }`, null (`v-model:sort`) |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 행의 `id` 또는 `null`. `multiple` 이면 `id` 배열 |
| `update:sort` | `{ key, direction }` 또는 `null` |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `cell-<key>` | `{ row, value }` |
| `header-<key>` | `{ column }` |
| `empty` | 없음 |

## Notes

- 밀도별 행 높이는 최소 높이다. 셀 슬롯에 이름과 이메일처럼 두 줄을 넣으면 행이 내용에 맞춰 늘어납니다.
- 열의 `wrap`을 `true`로 주면 긴 글을 말줄임하지 않고 여러 줄로 보여 줍니다.
- 열의 `sortable`을 `true`로 주면 열 머리가 버튼이 됩니다. 누를 때마다 오름차순, 내림차순, 정렬 해제 순으로 `update:sort` 를 내보냅니다. 열 머리에는 화살표와 `aria-sort` 가 붙습니다.
- 표는 `rows` 를 직접 정렬하지 않습니다. 쪽 넘기기를 하면 `rows` 는 한 쪽 분량뿐이라 표 안에서 정렬하면 전체 순서가 틀리기 때문입니다. 호출부(또는 서버)가 `v-model:sort` 값으로 전체 데이터를 정렬한 뒤 그 쪽을 넘깁니다.
- 셀 슬롯 안의 `button`, `a`, `input`, `select`, `textarea`, `label`, `[role=button]`, `[role=checkbox]`을 클릭하면 행 선택이 바뀌지 않습니다. 그 요소에서 누른 키(Enter, Space, 방향키)도 표가 가로채지 않습니다.
- `multiple`을 켜면 맨 앞에 체크박스 열이 생기고 `v-model`은 `id` 배열이 됩니다. 행 클릭, Space, Enter는 그 행의 선택을 켜고 끕니다. 방향키 이동과 Tab 정지는 단일 선택과 같고, 행 체크박스에는 Tab 이 멈추지 않습니다.
- 헤더 체크박스는 지금 `rows`에 있는 행만 모두 고르거나 풉니다. 다른 쪽에서 고른 `id`는 배열에 그대로 남습니다. 일부만 골랐으면 가로선(indeterminate)으로 보입니다.
- 체크박스의 접근성 이름은 `selectAllLabel`과 `rowSelectLabel`로 바꿉니다. 행마다 구분되도록 `rowSelectLabel`에 `` (row) => `${row.name} 선택` `` 처럼 함수를 넘기는 편이 좋습니다.
- `selectable`이 `false`면 `multiple`은 무시됩니다. `multiple`에서 `deselectable`은 쓰이지 않습니다.
- 행의 `key`와 선택 값으로 `row.id`를 씁니다. `id`가 없거나 중복되면 선택과 포커스가 제대로 동작하지 않습니다.
