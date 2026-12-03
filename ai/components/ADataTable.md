<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ADataTable

Data Table은 데이터를 행과 열로 정리해 보여 주는 표입니다. 주로 파일 목록, 작업 이력, 사용자 목록처럼 같은 형식의 항목을 비교해서 봐야 할 때 사용됩니다. 행 하나를 골라 상세 정보 화면과 함께 쓰거나, 여러 행을 골라 한꺼번에 처리하는 화면에 쓸 수 있습니다.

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
- 정렬과 쪽 넘기기 기능은 없다. 정렬은 호출부가 `rows` 를 정렬해 넘기고, 쪽 넘기기는 표 아래 APagination 으로 붙인다.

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
}

interface ADataTableEmits {
  'update:modelValue': (value: string | number | (string | number)[] | null) => void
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
}

/** Data Table 행. id 는 선택 상태를 구분하는 키다 */
interface RndTableRow {
  id: RndValue
  [key: string]: any
}

type RndValue = string | number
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
    <AButton variant="primary">다운로드</AButton>
  </ASelectionBar>
</template>
```

## 참고

- 밀도별 행 높이는 최소 높이다. 셀 슬롯에 이름과 이메일처럼 두 줄을 넣으면 행이 내용에 맞춰 늘어난다.
- 열의 `wrap`을 `true`로 주면 긴 글을 말줄임하지 않고 여러 줄로 보여 준다.
- 셀 슬롯 안의 `button`, `a`, `input`, `select`, `textarea`, `label`, `[role=button]`, `[role=checkbox]`을 클릭하면 행 선택이 바뀌지 않는다. 그 요소에서 발생한 키 입력(Enter, Space, 방향키)도 표가 가로채지 않는다.
- `multiple`을 켜면 맨 앞에 체크박스 열이 생기고 `v-model`은 `id` 배열이 된다. 행 클릭, Space, Enter는 그 행의 선택을 켜고 끈다. 방향키 이동과 Tab 정지는 단일 선택과 같고, 행 체크박스는 Tab 으로 멈추지 않는다.
- 헤더 체크박스는 지금 `rows`에 있는 행만 모두 고르거나 푼다. 다른 쪽에서 고른 `id`는 배열에 그대로 남는다. 일부만 골랐으면 가로선(indeterminate)으로 보인다.
- 체크박스의 접근성 이름은 `selectAllLabel`과 `rowSelectLabel`로 바꾼다. 행마다 구분되도록 `rowSelectLabel`에 `` (row) => `${row.name} 선택` `` 처럼 함수를 넘기는 편이 좋다.
- `selectable`이 `false`면 `multiple`은 무시한다. `multiple`에서 `deselectable`은 쓰이지 않는다.
- 행의 `key`와 선택 값으로 `row.id`를 쓴다. `id`가 없거나 중복되면 선택과 포커스가 올바르게 동작하지 않는다.
