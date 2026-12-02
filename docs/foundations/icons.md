# Icons

아이콘은 [Lucide](https://lucide.dev/icons/)를 씁니다. 컴포넌트 안의 아이콘도 모두 Lucide 이고, 화면을 만들 때도 같은 세트에서 고릅니다. 다른 아이콘 세트를 섞으면 선 두께와 모서리 모양이 달라지므로 쓰지 않습니다.

## 설치와 사용

디자인 시스템이 `@lucide/vue` 를 함께 설치하지만, 화면 코드에서 직접 import 한다면 과제 프로젝트에도 의존성으로 추가합니다. 다른 패키지의 의존성에 기대면 버전이 바뀌거나 빠질 수 있습니다.

```bash
npm install @lucide/vue
```

아이콘은 이름으로 하나씩 import 합니다. 쓴 아이콘만 번들에 들어갑니다.

```vue
<script setup>
import { Search, Download } from '@lucide/vue'
</script>

<template>
  <Search aria-hidden="true" class="text-icon-default" :size="16" />
</template>
```

아이콘 이름은 [Lucide 아이콘 목록](https://lucide.dev/icons/)에서 찾습니다. 목록의 이름(`circle-alert`)을 파스칼 표기(`CircleAlert`)로 바꿔 import 합니다.

## 크기

크기 토큰은 3단계입니다. 기본은 16px 이고, 버튼과 입력창 같은 컨트롤 안에서는 컨트롤 크기와 관계없이 16px 을 씁니다.

<FoundationIcons kind="size" />

| 토큰           | 값   | 용도                                    |
| -------------- | ---- | --------------------------------------- |
| `icon-size-sm` | 16px | 버튼, 입력창, 메뉴 항목, 표 안의 아이콘 |
| `icon-size-md` | 20px | 아이콘만 있는 버튼, 카드 제목 옆        |
| `icon-size-lg` | 24px | 페이지 제목 옆, 강조가 필요한 곳        |

Lucide 아이콘은 `size` prop 으로 크기를 정합니다. 클래스로 정하려면 `size-icon-sm` 처럼 토큰 유틸리티를 씁니다.

```vue
<Search :size="16" />
<Search class="size-icon-sm" />
```

체크박스의 체크 표시나 숫자 입력의 화살표처럼 컴포넌트 내부의 작은 표시는 11~14px 을 씁니다. 화면을 만들 때는 위 3단계 안에서 고릅니다.

## 선 두께

기본 선 두께는 2 입니다(Lucide 기본값). 크기에 따라 아래처럼 조정합니다.

| 아이콘 크기 | 선 두께    | 예                             |
| ----------- | ---------- | ------------------------------ |
| 14px 이하   | 2 ~ 2.5    | 체크 표시, 작은 화살표         |
| 16px        | 2          | 대부분의 아이콘                |
| 20px 이상   | 1.5 ~ 1.75 | 파일 올리기 영역, 빈 상태 그림 |

아이콘이 커질수록 선이 굵어 보이므로 두께를 조금 줄입니다.

```vue
<Upload :size="20" :stroke-width="1.75" />
```

## 색

아이콘 색은 아이콘 전용 토큰을 씁니다. 상태를 나타내는 아이콘(성공, 경고, 오류)은 해당 상태 색을 씁니다.

<FoundationIcons kind="color" />

| 유틸리티             | 용도                              |
| -------------------- | --------------------------------- |
| `text-icon-default`  | 기본 아이콘                       |
| `text-icon-muted`    | 보조 아이콘, 빈 상태 그림         |
| `text-icon-disabled` | 비활성 컨트롤 안의 아이콘         |
| `text-status-*-text` | 성공, 경고, 오류 같은 상태 아이콘 |

글자 옆에 붙는 아이콘은 색을 따로 정하지 않으면 글자 색을 따라갑니다(`currentColor`). 버튼 안 아이콘처럼 글자와 같은 색이어야 하는 경우는 색을 지정하지 않습니다.

## 접근성

- 글자와 함께 쓰는 아이콘은 장식이므로 `aria-hidden="true"` 를 붙입니다.
- 아이콘만 있는 버튼은 버튼에 `aria-label` 로 이름을 주고, 아이콘에는 `aria-hidden="true"` 를 붙입니다.

```vue
<AButton icon-only variant="secondary" aria-label="닫기">
  <X aria-hidden="true" :size="20" />
</AButton>
```

- 색만으로 상태를 구분하지 않습니다. 오류 아이콘 옆에는 오류 문구를 함께 씁니다.

## 컴포넌트에 아이콘 넘기기

`icon` 값을 받는 컴포넌트(`AEmptyState`, `ADropdownMenu`, `AContextMenu`)에는 아이콘 컴포넌트를 그대로 넘깁니다. 크기와 두께는 컴포넌트가 정합니다.

```vue
<script setup>
import { Inbox, Pencil, Trash2 } from '@lucide/vue'

const items = [[{ label: '수정', icon: Pencil }], [{ label: '삭제', icon: Trash2 }]]
</script>

<template>
  <AEmptyState :icon="Inbox" title="데이터가 없습니다" />
  <ADropdownMenu :items="items" />
</template>
```

## 컴포넌트에서 쓰는 아이콘

디자인 시스템 컴포넌트가 쓰는 아이콘입니다. 같은 뜻에는 같은 아이콘을 씁니다. 예를 들어 펼치기는 `ChevronDown`, 오류는 `CircleAlert`, 경고는 `TriangleAlert` 입니다.

<FoundationIcons kind="set" />

## Figma

Figma 라이브러리의 Icons 페이지에 자주 쓰는 Lucide 아이콘 40종이 있습니다(`icon/*`). 목록에 없는 아이콘은 Lucide Figma 플러그인이나 [lucide.dev](https://lucide.dev/icons/)에서 SVG 로 가져옵니다. 자세한 내용은 [Figma Library](../figma.md)를 참고하세요.
