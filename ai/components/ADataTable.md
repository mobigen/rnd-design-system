<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ADataTable

Data Table은 데이터를 행과 열로 정리해 보여 주는 표입니다.

- 분류: 데이터 보여 주기
- 관련: [APagination](APagination.md), [AEmptyState](AEmptyState.md), [ASkeleton](ASkeleton.md), [ASheet](ASheet.md), [ASelectionBar](ASelectionBar.md)

## 쓰는 경우

- 파일 목록, 작업 이력, 사용자 목록처럼 같은 형식의 항목을 행과 열로 비교하는 경우
- 행 하나를 골라 옆 패널이나 ASheet 에 상세를 보여 주는 목록-상세 화면
- `multiple` 로 여러 행을 골라 ASelectionBar 로 한꺼번에 처리하는 목록

## 쓰지 않는 경우

- 항목마다 형식이 다르거나 요약 카드로 보여 주는 경우 → ACard
- 계층이 있는 항목 → ATreeView
- 설정값 몇 개를 이름-값으로 보여 주는 경우 → ACard 안에 직접 배치

## 규칙

- 행마다 고유한 `id` 를 넣는다. 서버 데이터에 없으면 받은 뒤 만들어 넣는다.
- `v-model` 은 선택된 행의 `id` 하나다(없으면 `null`). `multiple` 을 켜면 `id` 배열이고 초깃값은 `[]` 로 둔다.
- 여러 행 선택은 `multiple` 로 켠다. 체크박스 열은 표가 그리므로 `cell-<key>` 슬롯에 ACheckbox 를 직접 넣지 않는다.
- `multiple` 이면 `rowSelectLabel` 에 행을 구분하는 함수(`(row) => row.name + ' 선택'`)를 넘긴다. 기본값은 모든 행이 같은 이름이다.
- 선택해서 할 일이 없는 표는 `:selectable="false"` 로 둔다. 기본값이 `true` 라 그대로 두면 행이 클릭 대상처럼 보인다.
- 표의 접근성 이름은 `aria-label` 속성으로 준다. 화면에 표 제목이 보여도 표와 연결되지 않는다.
- 상태는 `cell-<key>` 슬롯에 `ABadge` 로, 행 동작은 같은 슬롯에 `AButton size="sm"` 이나 ADropdownMenu 로 넣는다. 슬롯 안 버튼을 눌러도 행이 선택되지 않는다.
- 열 너비는 `width` 에 grid 트랙 값(`'120px'`, `'2fr'`)으로 주고, 숫자 열은 `align: 'right'` 로 둔다.
- 데이터가 없을 때는 `empty` 슬롯에 `AEmptyState` 를 `:bordered="false"` 로 넣는다. 불러오는 중에는 표 대신 ASkeleton 을 보인다.
- 정렬할 열은 `sortable: true` 로 두고 `v-model:sort` 로 상태(`{ key, direction }` 또는 `null`)를 받는다. 표는 머리 표시만 바꾸고 `rows` 를 정렬하지 않는다. 호출부가 그 값으로 전체 데이터를 정렬한 뒤 지금 쪽의 행을 넘긴다. 기본 정렬이 있으면 `sort` 초깃값에 넣어 머리에 보이게 한다.
- 이름, 날짜, 숫자 열처럼 기준이 분명한 열만 `sortable` 로 둔다. 배지, 행 동작 열에는 두지 않는다.
- 쪽 넘기기 기능은 없다. 표 아래 APagination 으로 붙인다.

## 타입

```ts
interface ADataTableProps {
  columns: RndTableColumn[]
  rows: RndTableRow[]
  /** 선택된 행의 id. multiple 이면 id 배열이다 */
  modelValue?: string | number | (string | number)[] | null
  /** 켜면 여러 행을 고른다. 맨 앞에 체크박스 열이 생기고 v-model 은 id 배열이 된다. selectable 이 false 면 무시한다 */
  multiple?: boolean
  /** 헤더의 전체 선택 체크박스 접근성 이름 */
  selectAllLabel?: string
  /** 행 체크박스 접근성 이름. 함수면 행을 받아 문구를 돌려준다 */
  rowSelectLabel?: string | ((row: RndTableRow) => string)
  density?: 'compact' | 'comfortable' | 'spacious'
  /** false 면 읽기 전용 표 — 행이 클릭·포커스 대상이 아니다 */
  selectable?: boolean
  /** 선택된 행을 다시 누르면 선택을 푼다(null 을 내보낸다). multiple 에서는 늘 토글이라 쓰이지 않는다 */
  deselectable?: boolean
  emptyText?: string
  /** 지금 정렬 상태 { key, direction: 'asc' | 'desc' }. null 이면 정렬 표시가 없다. 표는 rows 를 직접 정렬하지 않고 v-model:sort 로 바뀐 값만 알린다 */
  sort?: RndTableSort | null
}

interface ADataTableEmits {
  'update:modelValue': (value: string | number | (string | number)[] | null) => void
  'update:sort': (value: RndTableSort | null) => void
}

interface ADataTableSlots {
  [key: `header-${string}`]: (props: { column: RndTableColumn }) => any
  [key: `cell-${string}`]: (props: { row: RndTableRow; value: any }) => any
  empty?: (props: Record<string, never>) => any
}

/** Data Table 열 */
interface RndTableColumn {
  key: string
  label: string
  /** grid 트랙 값 ('120px', '2fr') */
  width?: string
  align?: 'left' | 'right' | 'center'
  /** true 면 긴 글을 말줄임하지 않고 여러 줄로 줄바꿈한다 */
  wrap?: boolean
  /** true 면 열 머리를 눌러 정렬 상태를 바꾼다. 행 정렬은 호출부가 한다 */
  sortable?: boolean
}

/** Data Table 행. id 는 선택 상태를 구분하는 키다 */
interface RndTableRow {
  id: RndValue
  [key: string]: any
}

type RndValue = string | number

/** Data Table 정렬 상태 */
interface RndTableSort {
  key: string
  direction: 'asc' | 'desc'
}
```

## 예시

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

## 참고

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
