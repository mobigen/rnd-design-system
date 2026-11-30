# Accordion

Accordion은 제목 목록을 먼저 보여 주고, 사용자가 누른 항목의 내용만 펼쳐 보여 주는 접이식 목록입니다. 주로 FAQ나 설정 그룹처럼 한 화면에 모두 펼치기에는 긴 내용을 정리할 때 사용됩니다. 필요한 항목만 열어 보게 하여 화면을 간결하게 유지하고, 사용자가 원하는 정보를 빠르게 찾도록 돕습니다.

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

- `title` 슬롯 내용은 헤더 `<button>` 안에 들어간다. 슬롯에 버튼·링크 같은 대화형 요소를 넣으면 안 된다.
