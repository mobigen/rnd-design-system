# Pagination

Pagination은 긴 목록을 여러 쪽으로 나누어 넘겨 볼 수 있게 하는 요소입니다. 주로 표나 검색 결과처럼 항목이 많아 한 화면에 모두 보여 주기 어려운 목록 아래에 사용됩니다. 이전·다음 이동과 함께 한 쪽에 표시할 개수를 고를 수 있어 사용자가 보기 편한 양을 직접 정할 수 있습니다.

## State

<ClientOnly><Playground name="APagination" /></ClientOnly>

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `page` | Number (필수) |
| `pageCount` | Number |
| `total` | Number |
| `perPage` | Number |
| `perPageOptions` | `Array` (`number[]`) |
| `perPageLabel` | String |
| `prevLabel` | String |
| `nextLabel` | String |
| `perPageText` | `Function` `(n) => string` |
| `pageText` | `Function` `(page, pageCount) => string` |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:page` | Number |
| `update:perPage` | Number |

## Notes

- `pageCount`와 `total`을 모두 넘기면 `pageCount`가 우선한다.
- 문구 기본값이 영어다(`Previous`, `Next`, `n per page`, `Page x of y`, `Rows per page`). 한국어 화면에서는 문구 prop 5개를 모두 넘겨야 한다.
