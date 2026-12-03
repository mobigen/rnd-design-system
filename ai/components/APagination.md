<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# APagination

Pagination은 긴 목록을 여러 쪽으로 나누어 넘겨 볼 수 있게 하는 요소입니다. 주로 표나 검색 결과처럼 항목이 많아 한 화면에 모두 보여 주기 어려운 목록 아래에 사용됩니다. 이전·다음 이동과 함께 한 쪽에 표시할 개수를 고를 수 있어 사용자가 보기 편한 양을 직접 정할 수 있습니다.

- 분류: 이동과 전환
- 관련: [ADataTable](ADataTable.md), [AEmptyState](AEmptyState.md)

## 쓰는 경우

- 표, 검색 결과처럼 항목이 많은 목록 아래에서 쪽을 넘기는 경우
- 한 쪽에 보여 줄 개수를 사용자가 고르게 하는 경우

## 쓰지 않는 경우

- 순서대로 입력하는 여러 단계 → AStepper
- 결과가 없는 목록 → AEmptyState (페이지 이동을 보이지 않는다)

## 규칙

- `v-model:page` 와 `v-model:per-page` 를 함께 쓴다. 페이지는 1부터 센다.
- 페이지 수는 `total`(전체 항목 수) 또는 `pageCount` 로 준다. 서버가 전체 개수를 주면 `total` 을 넘긴다.
- 목록을 자르거나 서버에 다시 요청하는 것은 호출부가 한다. `page`, `perPage` 가 바뀔 때 데이터를 불러온다.
- `perPage` 가 바뀌면 호출부가 `page` 를 1로 되돌린다. 컴포넌트는 범위를 넘을 때만 마지막 쪽으로 옮긴다.
- 한국어 화면에서는 `prevLabel`, `nextLabel`, `perPageLabel`, `perPageText`, `pageText` 를 모두 넘긴다. `perPageText` 와 `pageText` 는 문자열이 아니라 함수다.
- 쪽 번호 버튼은 없다. 이전, 다음과 현재 쪽 문구만 있다.
- 목록 바로 아래에 둔다. 목록과 떨어뜨려 페이지 맨 아래에 따로 두지 않는다.

## 타입

```ts
interface APaginationProps {
  page: number
  /** 전체 페이지 수. 넘기지 않으면 total 로 계산한다 */
  pageCount?: number
  /** 전체 항목 수 — pageCount 대신 넘기면 Math.ceil(total / perPage) 로 페이지 수를 구한다 */
  total?: number
  perPage?: number
  perPageOptions?: number[]
  /** 페이지당 개수 선택 상자의 접근성 이름 */
  perPageLabel?: string
  prevLabel?: string
  nextLabel?: string
  /** 문구를 만드는 함수. 다른 언어로 바꿀 때 넘긴다 */
  perPageText?: (perPage: number) => string
  pageText?: (page: number, pageCount: number) => string
}

interface APaginationEmits {
  'update:page': (value: number) => void
  'update:perPage': (value: number) => void
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { APagination } from '@mobigen/rnd-design-system'

const page = ref(1)
const perPage = ref(10)
</script>

<template>
  <APagination v-model:page="page" v-model:per-page="perPage" :page-count="10" />
</template>
```

## 참고

- `pageCount`와 `total`을 모두 넘기면 `pageCount`가 우선한다.
- 문구 기본값은 한국어다(`이전`, `다음`, `n개씩 보기`, `y쪽 중 x쪽`, `페이지당 개수`). 다른 언어 화면에서는 문구 prop 5개를 넘긴다.

## 알려진 한계

- `<select>`는 `styles/base.css`의 `select:focus` 규칙도 받아 포커스 중 테두리 색이 `focus-ring`으로 바뀐다. 이전/다음 버튼은 테두리 색이 그대로라 링 안쪽 모양이 조금 다르다. 마우스로 클릭해 포커스한 경우 `<select>`는 테두리 색만 바뀌고 링은 표시되지 않을 수 있다.
- 버튼 스타일을 `AButton`과 별도로 정의한다. `AButton`의 모양이 바뀌면 함께 고쳐야 한다.
