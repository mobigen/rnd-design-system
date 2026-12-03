<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AAvatar

Avatar는 사용자를 작은 원 안에 사진이나 이니셜로 나타내는 요소입니다. 주로 댓글 작성자, 담당자, 참여자 목록처럼 사람을 구분해서 보여 줘야 하는 곳에 사용됩니다. 사진이 없으면 이름 앞 두 글자를, 이름도 없으면 사람 아이콘을 보여 주어 어떤 경우에도 빈자리가 생기지 않습니다.

- 분류: 데이터 보여 주기
- 관련: [AHoverCard](AHoverCard.md), [ABadge](ABadge.md), [ADataTable](ADataTable.md)

## 쓰는 경우

- 댓글 작성자, 담당자, 참여자 목록처럼 사람을 구분해 보여 주는 곳
- 프로필 화면에서 사람을 크게 보여 주는 곳(`size="xl"`, `size="2xl"`)

## 쓰지 않는 경우

- 조직 로고, 서비스 아이콘, 파일 종류 표시 → `<img>` 또는 `@lucide/vue` 아이콘
- 사람의 역할이나 상태 표시 → ABadge 를 이름 옆에 둔다
- 이름에 올렸을 때 프로필 미리 보기 → AHoverCard 의 트리거로 AAvatar 와 이름을 넣는다

## 규칙

- `alt` 에 사람 이름을 준다. 사진의 대체 텍스트이자 사진이 없을 때의 접근성 이름이다.
- 사진을 못 불러오면 `initials`, 그것도 없으면 사람 아이콘으로 스스로 바뀐다. 대체 이미지를 `v-if` 로 따로 만들지 않는다.
- `initials` 는 앞 두 글자만 보인다. 이름 전체를 넘기지 말고 보일 글자를 골라 넘긴다.
- `tone` 은 기본 `auto` 로 둔다. 이름으로 색이 정해져 같은 사람은 어느 화면에서나 같은 색이 된다.
- 기본 크기는 `lg`(40px)다. 표 행처럼 촘촘한 곳에서는 `sm` 이나 `md` 를 준다.

## 타입

```ts
interface AAvatarProps {
  src?: string
  /** 이미지의 대체 텍스트이자, 이미지가 없을 때의 접근성 이름 */
  alt?: string
  initials?: string
  /** 이니셜 배경색. auto 는 이름(initials, 없으면 alt)에서 색을 정해 같은 사람은 늘 같은 색이 된다 */
  tone?: 'auto' | 'neutral' | 'primary' | 'blue' | 'indigo' | 'purple' | 'pink' | 'orange' | 'yellow' | 'lime' | 'teal' | 'brown'
  /** sm 28 · md 32 · lg 40 · xl 56 · 2xl 80px. xl 이상은 프로필 화면처럼 사람을 크게 보여 줄 때 쓴다 */
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
}
```

## 예시

```vue
<script setup>
import { AAvatar } from '@mobigen/rnd-design-system'
</script>

<template>
  <AAvatar src="/users/1.png" alt="홍길동" initials="홍" />
  <AAvatar initials="RN" alt="RND 사용자" />
  <AAvatar alt="이름 없는 사용자" />
  <AAvatar size="sm" initials="RN" alt="RND 사용자" />
  <AAvatar size="2xl" src="/users/1.png" alt="홍길동" />
</template>
```

## 참고

- 크기는 sm 28px, md 32px, lg 40px, xl 56px, 2xl 80px이다. xl 이상은 프로필 화면처럼 사람을 크게 보여 줄 때 쓴다.
