<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ADescriptionList

Description List는 항목 이름과 값을 짝지어 늘어놓는 읽기 전용 목록입니다.

- 분류: 데이터 보여 주기
- 관련: [ADataTable](ADataTable.md), [ACard](ACard.md), [ABadge](ABadge.md), [AFormField](AFormField.md)

## 쓰는 경우

- 상세 화면에서 한 대상의 기본 정보(번호, 기관, 기간, 담당자)를 이름과 값으로 보여 주는 경우
- 확인 단계에서 입력한 값을 다시 보여 주는 경우
- 시트나 대화상자 안의 짧은 속성 요약

## 쓰지 않는 경우

- 여러 대상을 같은 항목으로 비교하는 경우 → ADataTable
- 값을 고칠 수 있는 경우 → AFormField 와 입력 컴포넌트
- 항목이 하나뿐이거나 문장으로 쓰는 편이 짧은 경우 → 본문 글

## 규칙

- 값은 글자로 넘긴다. 배지, 링크, 아바타처럼 글자가 아닌 값은 `value` 슬롯에서 `item.key` 로 골라 그리고, 나머지 항목은 `item.value` 를 그대로 보인다.
- 상세 화면의 기본 정보는 `layout="vertical"` 과 `:columns="3"`, 시트나 좁은 영역은 기본(`horizontal`, 2열 또는 1열)을 쓴다.
- 긴 글(요약, 비고)은 `span` 으로 한 줄을 다 쓰게 한다.
- 소제목(`h2 text-lg font-semibold`)을 위에 두고 상자로 감싸지 않는다.

## 타입

```ts
interface ADescriptionListProps {
  /** { label, value, key?, span? } 배열. span 은 이 항목이 차지할 열 수다 */
  items: RndDescriptionItem[]
  /** 한 줄에 놓을 항목 수 */
  columns?: 1 | 2 | 3 | 4
  /** horizontal 은 라벨 왼쪽, 값 오른쪽. vertical 은 라벨 위, 값 아래 */
  layout?: 'horizontal' | 'vertical'
  /** 값이 비었을 때 보일 글자 */
  emptyText?: string
}

interface ADescriptionListSlots {
  value?: (props: { item: RndDescriptionItem }) => any
}

/** Description List 한 항목 */
interface RndDescriptionItem {
  label: string
  /** 비어 있으면(null, undefined, '') emptyText 를 보인다 */
  value?: string | number | null
  /** value 슬롯에서 항목을 고를 때 쓰는 이름 */
  key?: string
  /** 차지할 열 수. columns 보다 크면 columns 로 줄인다 */
  span?: number
}
```

## 예시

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

## 참고

- HTML `dl`, `dt`, `dd` 로 그립니다. 화면 읽기 프로그램이 라벨과 값을 짝지어 읽습니다.
- `horizontal` 은 라벨 폭이 112px 로 고정이라 열마다 값의 시작 위치가 맞습니다. 라벨이 길면 줄이 바뀝니다.
- `vertical` 은 라벨 위, 값 아래이며 값 글자가 한 단계 큽니다. 상세 화면의 기본 정보처럼 값이 주인공일 때 씁니다.
- 값이 `null`, `undefined`, 빈 글자면 `emptyText` 를 흐린 글자로 보입니다. `value` 슬롯을 쓰면 빈 값 처리도 슬롯이 맡습니다.
- `span` 은 `columns` 보다 클 수 없습니다. 넘으면 `columns` 로 줄입니다.
