# Media Card

Media Card는 위쪽에 이미지나 색 면을 두고 아래에 분류, 제목, 요약을 쓰는 글 카드입니다.

## State

<ClientOnly><Playground name="AMediaCard" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { AMediaCard } from '@mobigen/rnd-design-system'

const posts = ref([
  { id: 1, meta: '가이드 · 5분', title: '색 정리부터 시작하기', description: '작은 팀이 디자인 시스템을 만들 때 가장 먼저 할 일', cover: 'warm', saved: false },
  { id: 2, meta: '글쓰기 · 3분', title: '폼 오류 문구 쓰는 법', description: '무엇이 틀렸고 어떻게 고치는지 한 문장으로 알려 주기', cover: 'blue', saved: true }
])
</script>

<template>
  <ul class="grid grid-cols-3 gap-6 m-0 p-0 list-none">
    <li v-for="p in posts" :key="p.id">
      <AMediaCard
        v-model:bookmarked="p.saved"
        :href="`/guides/${p.id}`"
        :meta="p.meta"
        :title="p.title"
        :description="p.description"
        :cover="p.cover"
        bookmarkable
      />
    </li>
  </ul>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `title` | String (필수) |
| `meta` | String |
| `description` | String |
| `href` | String |
| `src` | String |
| `alt` | String |
| `cover` | blue, purple, warm, green, neutral (기본 blue) |
| `bookmarkable` | true, false |
| `bookmarked` | true, false |
| `bookmarkLabel` | String (기본 `저장`) |
| `width` | String (기본 `100%`) |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:bookmarked` | 바뀐 저장 여부 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `media` | 없음 |
| `footer` | 없음 |

## Notes

- `href` 를 주면 제목 링크가 카드 전체를 덮어 어디를 눌러도 이동합니다. 카드 안에 다른 링크나 버튼을 넣으려면 `footer` 슬롯에 넣습니다. 슬롯은 링크 위에 놓여 따로 눌립니다.
- 제목은 `h3` 입니다. 목록 위에 `h2` 소제목을 둡니다.
- 이미지(`src`)가 없으면 `cover` 색 면을 그립니다. 이미지는 16:9 비율로 잘립니다.
- 제목과 요약은 두 줄을 넘으면 말줄임합니다.
- 기본 너비가 `100%` 라 격자 칸을 채웁니다. 카드 목록은 `ul` 과 `li` 로 감쌉니다.
