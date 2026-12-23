# Pagination

Pagination은 긴 목록을 여러 쪽으로 나누고 쪽 사이를 오가게 하는 쪽 번호 막대입니다.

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

- `pageCount`와 `total`을 모두 넘기면 `pageCount`가 우선합니다.
- 문구 기본값은 한국어입니다(`이전`, `다음`, `n개씩 보기`, `y쪽 중 x쪽`, `페이지당 개수`). 다른 언어 화면에서는 문구 prop 5개를 넘깁니다.
