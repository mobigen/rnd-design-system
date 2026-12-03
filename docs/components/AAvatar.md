# Avatar

Avatar는 사용자를 작은 원 안에 사진이나 이니셜로 나타내는 요소입니다. 주로 댓글 작성자, 담당자, 참여자 목록처럼 사람을 구분해서 보여 줘야 하는 곳에 사용됩니다. 사진이 없으면 이름 앞 두 글자를, 이름도 없으면 사람 아이콘을 보여 주어 어떤 경우에도 빈자리가 생기지 않습니다.

## State

<ClientOnly><Playground name="AAvatar" /></ClientOnly>

## Examples

<Demo name="AAvatar" />

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `src` | String |
| `alt` | String |
| `initials` | String |
| `tone` | auto, neutral, primary, blue, indigo, purple, pink, orange, yellow, lime, teal, brown |
| `size` | sm, md, lg, xl, 2xl |

## Notes

- 크기는 sm 28px, md 32px, lg 40px, xl 56px, 2xl 80px이다. xl 이상은 프로필 화면처럼 사람을 크게 보여 줄 때 쓴다.
