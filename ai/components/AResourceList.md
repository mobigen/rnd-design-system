<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AResourceList

Resource List는 데이터셋, 테이블, 모델, API 같은 데이터 자원을 카드 격자나 한 줄 목록으로 늘어놓는 목록입니다.

- 분류: 데이터 보여 주기
- 관련: [AMediaCard](AMediaCard.md), [ADataTable](ADataTable.md), [ASegmentedControl](ASegmentedControl.md), [ADropdownMenu](ADropdownMenu.md)

## 쓰는 경우

- 데이터셋, 테이블, 모델, API, 파일처럼 데이터 자원을 훑어보고 하나를 골라 여는 경우 (데이터 카탈로그, 자원 관리)
- 같은 목록을 카드 격자와 한 줄 목록 중 사용자가 골라 보게 하는 경우
- 자원마다 규모(행 수, 용량), 컬럼, 담당자, 수정 시점을 함께 보여 주는 경우

## 쓰지 않는 경우

- 열 기준으로 정렬하거나 여러 행을 골라 한꺼번에 처리해야 하는 경우 → ADataTable
- 대표 이미지가 있는 글(자료실, 공지)을 보여 주는 경우 → AMediaCard
- 자원 하나의 속성을 자세히 보여 주는 경우 → ADescriptionList

## 규칙

- 보기 전환은 목록 위 오른쪽에 `ASegmentedControl`(카드 / 목록)을 두고 그 값을 `view` 에 넘긴다. 고른 값은 다음 방문에도 남긴다.
- 목록 위 도구 줄은 검색 `AInput size="md"`, 정렬 `ASelect size="md"`, 보기 전환 `ASegmentedControl`(기본 `sm`)으로 높이를 32px 로 맞춘다. `ASelect` 는 기본이 `xl` 이라 `size` 를 빠뜨리면 높이가 어긋난다.
- 상세로 가는 주소가 있으면 항목에 `href` 를 주고, 화면 안에서 여는 경우(시트, 대화상자)는 `@open` 을 받는다. 항목을 `a` 나 `button` 으로 다시 감싸지 않는다.
- 더보기 메뉴는 `#actions="{ item }"` 슬롯에 `ADropdownMenu` 를 `icon-only` `variant="ghost"` `size="sm"` `align="end"` 로 넣고, `aria-label` 에 항목 이름을 넣는다.
- `type` 은 dataset, table, model, api, file 중 하나로 준다. 아이콘 칸 색은 하나로 정해져 있어 바꾸지 않는다.
- `stats` 는 2 ~ 3개까지 둔다. 데이터셋과 테이블은 행, 컬럼, 용량(또는 갱신 주기), 모델은 파라미터, 대표 지표, 용량, API 는 엔드포인트, 호출 수, 응답 시간이다. 같은 종류끼리는 이름과 순서를 같게 한다.
- 값은 화면에 그대로 보이므로 호출부가 미리 줄여 쓴다 ('2.1M', '48 GB', '2일 전').
- `fields` 는 대표 컬럼 4 ~ 5개만 넣고 전체 수는 `fieldCount` 로 준다. 컬럼이 없는 모델과 API 는 비운다.
- `status` 는 상태가 있는 자원에만 쓴다. 공개, 완료는 success, 진행 중은 info, 점검과 경고는 warning, 실패는 danger, 비공개와 보관은 neutral 이다.
- 카드 열 수는 `columns` 를 주지 않고 기본값 auto 에 맡긴다. 화면 폭에 따라 열이 늘고 줄며 5열을 넘지 않는다. 열 수를 꼭 고정해야 할 때만 2 ~ 5 를 준다.
- 항목이 수십 개를 넘으면 아래에 `APagination` 을 둔다.

## 타입

```ts
interface AResourceListProps {
  /** [{ id, title, description, type, format, private, status, stats, fields, fieldCount, owner, updated, href, icon }] */
  items?: RndResourceItem[]
  /** grid 는 카드 격자, list 는 한 줄 목록이다 */
  view?: 'grid' | 'list'
  /** 카드 격자의 열 수. auto 는 카드 최소 폭(16rem)에 맞춰 화면이 넓을수록 열을 늘린다. view 가 list 면 쓰지 않는다 */
  columns?: 'auto' | 2 | 3 | 4 | 5
  /** 카드에 보이는 컬럼 수. 넘는 컬럼은 +n 으로 줄인다 */
  maxFields?: number
  /** 목록의 접근성 이름. 화면에 보이는 소제목이 없을 때 준다 */
  ariaLabel?: string
  /** items 가 비었을 때 보이는 문구 */
  emptyText?: string
}

interface AResourceListEmits {
  open: (item: RndResourceItem) => void
}

interface AResourceListSlots {
  actions?: (props: { item: RndResourceItem }) => any
}

/** Resource List 항목 하나 (데이터셋, 테이블, 모델, API, 파일) */
interface RndResourceItem {
  id?: string | number
  title: string
  description?: string
  /** 자원 종류. 아이콘과 종류 글자가 정해진다. 없으면 dataset */
  type?: 'dataset' | 'table' | 'model' | 'api' | 'file'
  /** 종류 아이콘 대신 쓸 @lucide/vue 아이콘 컴포넌트 */
  icon?: any
  /** 저장 형식이나 제공 방식 (CSV, Parquet, PostgreSQL, REST) */
  format?: string
  /** 참이면 자물쇠 표시를 붙인다 */
  private?: boolean
  /** 오른쪽 위 상태 배지. tone 은 ABadge 의 tone 이다 */
  status?: { label: string; tone?: string }
  /** 규모 숫자. 2 ~ 3개 */
  stats?: RndResourceStat[]
  /** 컬럼 미리보기. maxFields 개까지 보인다 */
  fields?: RndResourceField[]
  /** 전체 컬럼 수. fields 보다 많으면 +n 으로 보인다 */
  fieldCount?: number
  owner?: { name: string; initials?: string; src?: string }
  /** 마지막 수정 시점. 화면에 그대로 보인다 ('2일 전') */
  updated?: string
  /** 주면 제목이 이 주소로 가는 링크가 된다. 없으면 open 이벤트를 낸다 */
  href?: string
  [key: string]: any
}

/** Resource List 카드의 규모 숫자 한 칸 (행 수, 용량) */
interface RndResourceStat {
  label: string
  value: string | number
}

/** Resource List 카드의 컬럼 미리보기 한 칸 */
interface RndResourceField {
  name: string
  /** 값 형식. 아이콘으로 보인다. 없으면 text */
  type?: 'number' | 'text' | 'date' | 'boolean' | 'json' | 'geo'
}
```

## 예시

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

## 참고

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
