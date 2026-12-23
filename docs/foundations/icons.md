# Icons

아이콘은 [Lucide](https://lucide.dev/icons/) 한 세트만 씁니다.

## 크기

세 가지 크기만 씁니다. 20px 이상이면 선 두께를 `:stroke-width="1.75"` 로 조금 줄입니다.

<FoundationIcons kind="size" />

## 색

버튼 안처럼 글자와 같은 색이면 색을 지정하지 않습니다.

<FoundationIcons kind="color" />

## 뜻별 아이콘

같은 뜻에는 같은 아이콘을 씁니다. `icon` 을 받는 컴포넌트(`AEmptyState`, `ADropdownMenu`, `AContextMenu`, `ASideNav`)에는 아이콘 컴포넌트를 그대로 넘깁니다.

<FoundationIcons kind="set" />

Figma 라이브러리에는 자주 쓰는 40종이 있습니다. 나머지는 [lucide.dev](https://lucide.dev/icons/)에서 가져옵니다.

## 쓰는 법

<FoundationIcons kind="dodont" />

## 코드

목록의 이름(`circle-alert`)은 파스칼 표기(`CircleAlert`)로 가져옵니다. 화면 코드에서 직접 import 하면 과제 프로젝트에도 `npm install @lucide/vue` 로 추가합니다.

```vue
<script setup>
import { Search, X } from '@lucide/vue'
</script>

<template>
  <!-- 글자와 함께 쓰는 아이콘은 읽지 않게 한다 -->
  <Search aria-hidden="true" class="text-icon-default" :size="16" />

  <!-- 아이콘만 있는 버튼은 버튼에 이름을 준다 -->
  <AButton icon-only variant="secondary" aria-label="닫기">
    <X aria-hidden="true" :size="20" />
  </AButton>
</template>
```
