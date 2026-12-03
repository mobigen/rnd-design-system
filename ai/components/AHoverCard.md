<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AHoverCard

Hover Card는 이름이나 링크에 마우스를 올리거나 포커스하면 간단한 정보를 카드로 보여 주는 요소입니다. 주로 사용자 프로필이나 항목 요약처럼 페이지를 옮기지 않고 미리 확인할 정보에 사용됩니다. 상세 화면으로 이동하기 전에 필요한 내용을 먼저 보여 주어 불필요한 이동을 줄입니다.

- 분류: 겹쳐 띄우기
- 관련: [ATooltip](ATooltip.md), [APopover](APopover.md), [AAvatar](AAvatar.md)

## 쓰는 경우

- 사람 이름, 프로젝트명, 링크에 올렸을 때 상세 화면으로 가기 전에 요약을 미리 보여 주는 경우
- 표나 목록의 축약된 항목에 프로필, 소속, 가입일 같은 보조 정보를 덧붙이는 경우

## 쓰지 않는 경우

- 아이콘 버튼의 이름처럼 짧은 글 한 줄 → ATooltip
- 눌러서 여는 설정, 필터 조건, 입력 → APopover
- 확인이나 입력이 필요한 작업 → ADialog

## 규칙

- 마우스를 올리거나 포커스하면 열린다. `trigger` 슬롯에는 링크나 버튼처럼 포커스를 받는 요소를 넣는다. `span` 만 넣으면 키보드로 열 수 없다.
- 카드 내용은 미리 보기일 뿐이다. 같은 정보와 동작을 트리거가 가리키는 상세 화면에서도 볼 수 있어야 한다.
- 기본 모양은 `avatar` 슬롯 + `title` + `description` + `meta` 다. 사람이면 `avatar` 슬롯에 AAvatar 를 넣는다.
- 기본 모양과 다른 내용이 필요하면 `default` 슬롯을 쓴다. 이때 기본 아바타와 글은 모두 빠지므로 필요한 것을 직접 넣는다.
- 목록처럼 트리거가 촘촘히 놓이면 `openDelay` 를 주어 마우스가 지나갈 때마다 열리지 않게 한다.

## 타입

```ts
interface AHoverCardProps {
  title?: string
  description?: string
  meta?: string
  /** 카드 너비(CSS 값) */
  width?: string
  placement?: 'top' | 'bottom' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  /** 나타나기까지의 지연(ms). 0 이면 바로 나타난다 */
  openDelay?: number
  /** 사라지기까지의 지연(ms). 트리거에서 카드로 마우스를 옮기는 사이 닫히지 않게 한다 */
  closeDelay?: number
}

interface AHoverCardSlots {
  trigger?: (props: { open: boolean }) => any
  default?: (props: Record<string, never>) => any
  avatar?: (props: Record<string, never>) => any
}
```

## 예시

```vue
<script setup>
import { AHoverCard, AButton } from '@mobigen/rnd-design-system'
</script>

<template>
  <AHoverCard
    title="@nextjs"
    description="The React Framework – created and maintained by @vercel."
    meta="Joined December 2021"
  >
    <template #trigger>
      <AButton variant="secondary">@nextjs</AButton>
    </template>
  </AHoverCard>
</template>
```
