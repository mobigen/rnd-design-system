# Accordion

Accordion은 제목 목록을 먼저 보여 주고, 사용자가 누른 항목의 내용만 펼쳐 보여 주는 접이식 목록입니다.

## State

<ClientOnly><Playground name="AAccordion" /></ClientOnly>

## Examples

<Demo name="AAccordion" />

## Code

```vue
<script setup>
import { AAccordion } from '@mobigen/rnd-design-system'

const items = [
  { title: 'Is it accessible?', content: 'Yes. It adheres to the WAI-ARIA design pattern.' },
  { title: 'Is it styled?', content: 'Yes. It comes with default styles.' }
]
</script>

<template>
  <AAccordion :items="items" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `items` | `Array` (`{ title: string, content: string }[]`) (필수) |
| `multiple` | true, false |
| `modelValue` | Number, Array |
| `defaultOpen` | Number, Array |
| `marker` | String. 제목 앞 주 색 표시(예: `Q`) |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | `Number` 또는 `Number[]` |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `title` | `{ item, index, open }` |
| `content` | `{ item, index }` |

## Notes

- 열린 항목은 제목과 화살표가 주 색으로 바뀌고 내용은 옅은 주 색 면(`bg-bg-surface-selected`)에 놓인다.
- `marker` 는 `aria-hidden` 이라 화면 낭독기는 제목만 읽는다.
- `title` 슬롯 내용은 헤더 `<button>` 안에 들어간다. 슬롯에 버튼·링크 같은 대화형 요소를 넣으면 안 된다.
