# Resource List

Resource List는 데이터셋, 테이블, 모델, API 같은 데이터 자원을 카드 격자나 한 줄 목록으로 늘어놓는 목록입니다.

## State

<ClientOnly><Playground name="AResourceList" /></ClientOnly>

## Examples

<Demo name="AResourceList" />

## Code

```vue
<script setup>
import { ref } from 'vue'
import { Ellipsis } from '@lucide/vue'
import { AResourceList, ADropdownMenu, ASegmentedControl } from '@mobigen/rnd-design-system'

const view = ref('grid')
const items = [
  {
    id: 'ocr',
    type: 'dataset',
    title: '공공문서 OCR 학습 데이터셋',
    description: '행정 문서 스캔본과 글자 위치 라벨',
    format: 'Parquet',
    status: { label: '공개', tone: 'success' },
    stats: [
      { label: '행', value: '128,400' },
      { label: '컬럼', value: '12' },
      { label: '용량', value: '48 GB' }
    ],
    fields: [
      { name: 'doc_id', type: 'text' },
      { name: 'page_no', type: 'number' },
      { name: 'bbox', type: 'json' },
      { name: 'created_at', type: 'date' }
    ],
    fieldCount: 12,
    owner: { name: '김하늘' },
    updated: '2일 전'
  }
]
const menu = [[{ label: '편집' }, { label: '복제' }], [{ label: '삭제' }]]

function openDetail(item) {
  // 상세 화면으로 이동한다
}
</script>

<template>
  <ASegmentedControl
    v-model="view"
    aria-label="보기 방식"
    :options="[
      { value: 'grid', label: '카드' },
      { value: 'list', label: '목록' }
    ]"
  />
  <AResourceList :items="items" :view="view" aria-label="데이터 자원" @open="openDetail">
    <template #actions="{ item }">
      <ADropdownMenu :sections="menu" icon-only variant="ghost" size="sm" align="end" :aria-label="`${item.title} 메뉴`">
        <template #trigger><Ellipsis :size="16" aria-hidden="true" /></template>
      </ADropdownMenu>
    </template>
  </AResourceList>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `items` | `{ id?, title, description?, type?, format?, private?, status?, stats?, fields?, fieldCount?, owner?, updated?, href?, icon? }` 배열 |
| `view` | grid, list (기본 grid) |
| `columns` | auto, 2, 3, 4, 5 (기본 auto) |
| `maxFields` | Number (기본 4) |
| `ariaLabel` | String |
| `emptyText` | String (기본 `항목이 없습니다`) |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `open` | 누른 항목. `href` 가 없는 항목만 보냅니다 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `actions` | `{ item }` |

## Notes

- `type` 은 아이콘과 종류 글자를 정합니다. 아이콘 칸 색은 종류와 상관없이 옅은 파랑 하나입니다. 비우면 dataset 입니다.
- 카드는 아이콘과 종류, 형식, 상태가 있는 머리 줄, 제목과 설명, 규모 숫자(`stats`), 컬럼 미리보기(`fields`), 담당자와 수정 시점 순서로 그립니다. 없는 항목은 그리지 않습니다.
- 컬럼은 `maxFields` 개까지 보이고, 나머지는 `+n` 으로 줄입니다. 전체 수는 `fieldCount` 로 줍니다.
- 제목이 카드(목록에서는 줄) 전체를 덮어 어디를 눌러도 열립니다. `href` 가 있으면 링크로 이동하고, 없으면 `open` 이벤트를 보냅니다.
- 상태 배지와 `actions` 슬롯은 제목 위에 놓여 따로 눌립니다. 더보기 메뉴는 이 슬롯에 넣습니다.
- 목록 보기는 규모 숫자를 같은 폭 칸에 두어 줄끼리 세로로 맞춥니다. 항목마다 `stats` 의 이름과 순서를 같게 둡니다. 담당자 칸은 목록 폭이 42rem 이상일 때만 보입니다.
- `columns` 가 auto 면 카드를 16rem 이상으로 두고 목록 폭에 들어가는 만큼 열을 채웁니다. 화면이 넓을수록 열이 늘어나고, 5열을 넘지 않습니다.
- 카드 폭이 16rem 보다 좁으면 규모 숫자를 한 줄씩 세로로 쌓습니다.
- 제목은 `h3` 입니다. 목록 위에 `h2` 소제목을 둡니다.
- `items` 가 비면 Empty State 로 `emptyText` 를 보여 줍니다.
