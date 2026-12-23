<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AMediaCard

Media Card는 위쪽에 이미지나 색 면을 두고 아래에 분류, 제목, 요약을 쓰는 글 카드입니다.

- 분류: 데이터 보여 주기
- 관련: [ACard](ACard.md), [ADataTable](ADataTable.md), [AEmptyState](AEmptyState.md)

## 쓰는 경우

- 자료실, 성과물(논문, 특허, SW), 공지, 가이드처럼 같은 형식의 글을 격자로 훑어보는 경우
- 대표 이미지가 있어 이미지로 글을 구분하는 편이 빠른 경우
- 나중에 볼 글을 저장(북마크)하게 하는 경우

## 쓰지 않는 경우

- 항목 수가 많고 날짜, 상태, 담당자를 비교해야 하는 경우 → ADataTable
- 설정 묶음, 요약 지표처럼 글이 아닌 내용을 묶는 경우 → ACard
- 카드 중 하나를 고르는 경우 → AChoiceCard

## 규칙

- 카드 목록은 `ul class="grid grid-cols-3 gap-6 m-0 p-0 list-none"` 에 `li` 로 하나씩 넣는다. 폭이 좁은 화면은 `grid-cols-2` 로 줄인다.
- 카드를 눌러 상세로 가게 하려면 `href` 를 준다. 카드 전체를 `a` 나 `button` 으로 다시 감싸지 않는다.
- 카드 안의 다른 버튼, 배지, 아바타는 `footer` 슬롯에 넣는다. 본문 쪽에 직접 넣으면 링크에 덮여 눌리지 않는다.
- `meta` 는 "분류 · 읽는 시간" 이나 "분류 · 날짜" 처럼 짧게 쓴다.
- 이미지가 없을 때 위쪽 면은 표지 색 토큰(`color-cover-*`)으로 그린다. `cover` 는 분류마다 하나씩 정해 같은 분류는 같은 색이 되게 한다.
- 저장 버튼은 `bookmarkable` 과 `v-model:bookmarked` 를 함께 쓴다. 저장 상태는 서버에 남긴다.
- 제목은 `h3` 이므로 목록 위에 `h2` 소제목을 둔다.

## 타입

```ts
interface AMediaCardProps {
  title: string
  /** 제목 위의 작은 글자. 분류와 읽는 시간, 날짜처럼 짧게 쓴다 */
  meta?: string
  /** 제목 아래 요약. 두 줄을 넘으면 말줄임한다 */
  description?: string
  /** 주면 카드 전체가 이 주소로 가는 링크가 된다 */
  href?: string
  /** 위쪽 이미지 주소. 없으면 cover 색 면을 그린다 */
  src?: string
  /** 이미지의 대체 텍스트. 장식용 이미지면 비워 둔다 */
  alt?: string
  /** 이미지가 없을 때 위쪽 면의 색 */
  cover?: 'blue' | 'purple' | 'warm' | 'green' | 'neutral'
  /** 오른쪽 위 저장 버튼을 보인다 */
  bookmarkable?: boolean
  /** 저장 여부. v-model:bookmarked 로 쓴다 */
  bookmarked?: boolean
  /** 저장 버튼의 접근성 이름 */
  bookmarkLabel?: string
  /** CSS 너비 값. 기본은 부모 폭(격자 칸)을 채운다 */
  width?: string
}

interface AMediaCardEmits {
  'update:bookmarked': (value: boolean) => void
}

interface AMediaCardSlots {
  media?: (props: Record<string, never>) => any
  footer?: (props: Record<string, never>) => any
}
```

## 예시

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

## 참고

- `href` 를 주면 제목 링크가 카드 전체를 덮어 어디를 눌러도 이동합니다. 카드 안에 다른 링크나 버튼을 넣으려면 `footer` 슬롯에 넣습니다. 슬롯은 링크 위에 놓여 따로 눌립니다.
- 제목은 `h3` 입니다. 목록 위에 `h2` 소제목을 둡니다.
- 이미지(`src`)가 없으면 `cover` 색 면을 그립니다. 이미지는 16:9 비율로 잘립니다.
- 제목과 요약은 두 줄을 넘으면 말줄임합니다.
- 기본 너비가 `100%` 라 격자 칸을 채웁니다. 카드 목록은 `ul` 과 `li` 로 감쌉니다.
