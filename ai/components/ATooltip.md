<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ATooltip

Tooltip은 요소에 마우스를 올리거나 포커스하면 짧은 설명을 띄우는 요소입니다. 주로 아이콘만 있는 버튼처럼 이름이 화면에 보이지 않는 요소에 사용됩니다. 화면을 복잡하게 만들지 않으면서 필요한 순간에만 설명을 보여 줍니다.

- 분류: 겹쳐 띄우기
- 관련: [AButton](AButton.md), [APopover](APopover.md), [AHoverCard](AHoverCard.md)

## 쓰는 경우

- 아이콘만 있는 버튼처럼 이름이 화면에 보이지 않는 요소의 이름 보여 주기
- 잘린 글자나 약어처럼 짧은 보충 설명이 필요한 요소

## 쓰지 않는 경우

- 작업에 꼭 필요한 정보, 오류 문구 → 화면에 글로 보인다 (`hint`, `error`, AAlert)
- 버튼, 링크, 입력처럼 조작할 내용을 담는 경우 → APopover
- 이름, 링크에 올렸을 때 내용 미리 보기 → AHoverCard
- 라벨이 이미 보이는 버튼 → 쓰지 않는다

## 규칙

- `text` 는 필수 문자열이다. 짧은 한 줄로 쓰고, 길어지면 `maxWidth` 를 준다.
- 기본 슬롯에는 대상 요소 하나만 넣는다. 말풍선은 슬롯의 첫 요소를 기준으로 위치를 잡는다.
- 대상은 버튼, 링크처럼 포커스를 받는 요소로 둔다. 키보드 사용자는 포커스할 때만 말풍선을 본다.
- AButton `iconOnly` 와 쓸 때는 버튼의 `aria-label` 과 `text` 를 같은 문구로 둔다. 이때 `tooltipId` 는 연결하지 않는다.
- `text` 가 이름과 다른 보충 설명이면 슬롯 값 `tooltipId` 를 대상의 `aria-describedby` 에 넣는다(`<template #default="{ tooltipId }">`).
- 위치는 `placement` 로 정한다. 기본은 `top` 이고 자리가 없으면 반대쪽으로 뒤집힌다.

## 타입

```ts
interface ATooltipProps {
  text: string
  placement?: 'top' | 'bottom' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  /** 나타나기까지의 지연(ms). 0 이면 바로 나타난다 */
  delay?: number
  /** 최대 너비(CSS 값). 지정하면 그 너비에서 줄바꿈하고, 없으면 한 줄로 표시한다 */
  maxWidth?: string
}

interface ATooltipSlots {
  default?: (props: { tooltipId: string }) => any
}
```

## 예시

```vue
<script setup>
import { ATooltip, AButton } from '@mobigen/rnd-design-system'
</script>

<template>
  <ATooltip text="Add to library">
    <AButton variant="secondary">Hover me</AButton>
  </ATooltip>
</template>
```

## 참고

- `aria-describedby` 연결은 자동이 아니다. 호출부가 `tooltipId`를 대상 요소에 직접 넣어야 한다.
