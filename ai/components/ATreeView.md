<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ATreeView

Tree View는 폴더 구조처럼 위아래 관계가 있는 항목을 펼치고 접으며 보여 주는 목록입니다. 주로 데이터 카탈로그의 분류, 파일 구조, 조직도처럼 계층이 있는 데이터를 탐색할 때 사용됩니다. 화살표를 누르면 하위 항목이 펼쳐지고, `checkable`을 켜면 체크박스로 여러 항목을 한 번에 고를 수 있습니다.

- 분류: 선택
- 관련: [ASelect](ASelect.md), [ADataTable](ADataTable.md), [ACheckbox](ACheckbox.md)

## 쓰는 경우

- 데이터 카탈로그 분류, 파일 구조, 조직도처럼 계층이 있는 항목의 탐색
- 계층 안에서 항목 하나를 골라 옆 영역에 상세를 보여 주는 경우
- 상위 항목 단위로 하위 항목을 한꺼번에 고르는 경우(`checkable`)

## 쓰지 않는 경우

- 계층 없는 선택지에서 고르는 경우 → ASelect
- 항목마다 여러 속성을 비교해야 하는 경우 → ADataTable
- 서비스 기능 영역 사이 이동 → ANavigationMenu

## 규칙

- `ariaLabel` 을 준다. 트리가 무엇의 목록인지 쓴다("데이터 카탈로그").
- `items` 는 `{ id, label, children, hasChildren, loading, icon, count, disabled }` 배열이다. `id`, `label` 은 필수다.
- 하위 항목을 서버에서 나눠 받으면 `hasChildren: true` 로 화살표를 보이고, `expand` 에서 불러와 `children` 을 채운다. 빈 `children: []` 만으로는 화살표가 나오지 않는다.
- 펼침은 `v-model:expanded` 로 묶는다. 묶지 않으면 화살표를 눌러도 펼쳐지지 않는다. 처음부터 펼칠 항목은 그 배열에 id 를 넣어 둔다.
- 선택은 `v-model`(id 하나), 체크는 `checkable` 과 `v-model:checked`(id 배열)로 따로 묶는다. 체크를 켜도 선택은 별개로 동작한다.
- 선택한 노드 전체가 필요하면 `select` 이벤트를 받는다. `v-model` 에는 id 만 들어온다.
- 줄 오른쪽 동작은 `actions` 슬롯에 둔다. 아이콘 버튼에는 노드 이름을 넣은 `aria-label` 을 준다("대기질 하위 항목 추가").
- `icon` 에는 `@lucide/vue` 아이콘 컴포넌트를 넘긴다. 아이콘을 모두 숨기려면 `:show-icons="false"` 를 준다.

## 타입

```ts
interface ATreeViewProps {
  /** [{ id, label, children, hasChildren, loading, icon, count, disabled }] */
  items?: RndTreeNode[]
  /** 선택된 노드의 id */
  modelValue?: string | number | null
  /** 펼쳐진 노드의 id 목록 (v-model:expanded) */
  expanded?: RndValue[]
  /** 참이면 폴더·파일 아이콘을 보인다. 노드의 icon 이 있으면 그 아이콘을 쓴다 */
  showIcons?: boolean
  /** 참이면 줄마다 체크박스를 보인다. 상위 노드를 체크하면 하위 노드가 모두 함께 체크된다 */
  checkable?: boolean
  /** 체크된 끝 노드(자식이 없는 노드)의 id 목록 (v-model:checked). 상위 노드의 상태는 하위 노드로 정해진다 */
  checked?: RndValue[]
  /** 한 단계 들여쓰기 폭(px) */
  indent?: number
  ariaLabel?: string
  /** 노드의 loading 이 참일 때 스피너가 보조기기에 읽어 주는 글 */
  loadingLabel?: string
}

interface ATreeViewEmits {
  'update:modelValue': (value: string | number | null) => void
  'update:expanded': (value: RndValue[]) => void
  'update:checked': (value: RndValue[]) => void
  select: (node: RndTreeNode) => void
  expand: (node: RndTreeNode) => void
}

interface ATreeViewSlots {
  actions?: (props: { node: RndTreeNode; level: number }) => any
}

/** Tree View 노드 */
interface RndTreeNode {
  id: RndValue
  label: string
  children?: RndTreeNode[]
  /** 참이면 children 이 비어 있어도 펼침 화살표를 보인다. 펼칠 때 하위 항목을 불러오는 노드에 쓴다 */
  hasChildren?: boolean
  /** 참이면 펼침 화살표 자리에 스피너를 보인다 */
  loading?: boolean
  icon?: Component
  count?: number | string
  disabled?: boolean
  [key: string]: any
}

type RndValue = string | number
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { Plus } from '@lucide/vue'
import { ATreeView } from '@mobigen/rnd-design-system'

const selected = ref(null)
const expanded = ref(['env'])
const checked = ref([])
const items = [
  {
    id: 'env',
    label: '환경',
    children: [
      { id: 'air', label: '대기질' },
      { id: 'water', label: '수질' }
    ]
  },
  { id: 'traffic', label: '교통' }
]
</script>

<template>
  <ATreeView
    v-model="selected"
    v-model:expanded="expanded"
    v-model:checked="checked"
    :items="items"
    checkable
    aria-label="데이터 카탈로그"
  >
    <template #actions="{ node }">
      <button v-if="node.children" type="button" :aria-label="`${node.label} 하위 항목 추가`">
        <Plus :size="16" />
      </button>
    </template>
  </ATreeView>
</template>
```

## 참고

- 키보드로 위아래 화살표는 이동, 오른쪽 화살표는 펼치기, 왼쪽 화살표는 접기 또는 상위 항목으로 이동, Enter는 선택이다. Space는 `checkable`이 켜져 있으면 체크, 아니면 선택이다.
- `checked`에는 자식이 없는 끝 노드의 id만 들어간다. 상위 노드는 하위 노드가 모두 체크되면 체크로, 일부만 체크되면 가로선으로 표시된다.
- `actions` 슬롯의 버튼은 마우스를 올리거나 포커스가 있거나 선택된 줄에서만 보인다. 터치 화면에서는 항상 보인다.
- `id`는 전체 트리에서 겹치지 않아야 한다.
- 항목이 수천 개를 넘으면 화면이 느려질 수 있다. 하위 항목은 펼칠 때 불러오는 방식을 권장한다.
- 펼칠 때 불러오려면 노드에 `hasChildren: true`를 주고 `children`은 비워 둔다. 펼치는 순간 `expand` 이벤트가 노드와 함께 발생하므로, 그때 `loading`을 켜고 불러온 뒤 `children`을 채우고 `loading`을 끈다.
- `hasChildren`을 주지 않으면 `children`에 항목이 하나 이상 있을 때만 펼칠 수 있는 노드로 본다.
- `expand` 는 펼칠 때만 발생하고 접을 때는 발생하지 않는다. 이미 불러온 노드인지는 호출부가 확인한다.
