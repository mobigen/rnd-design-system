# Popover

Popover는 버튼 옆에 띄워 추가 내용을 보여 주는 작은 창입니다.

## State

<ClientOnly><Playground name="APopover" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { APopover, AButton, ACalendar } from '@mobigen/rnd-design-system'

const open = ref(false)
const date = ref(new Date(2024, 0, 22))
</script>

<template>
  <APopover v-model="open" :panel-width="280" :panel-max-height="320">
    <template #trigger="{ toggle }">
      <AButton variant="secondary" @click="toggle">기간 선택 열기</AButton>
    </template>
    <template #content>
      <ACalendar v-model="date" />
    </template>
  </APopover>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | true, false |
| `panelWidth` | Number |
| `panelMaxHeight` | Number |
| `placement` | auto, bottom, top |
| `align` | start, end |
| `autoFocus` | true, false |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | Boolean |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `trigger` | `{ open, toggle, close }` |
| `content` | `{ close }` |

## Methods

| 이름 | 설명 |
| --- | --- |
| `updatePosition()` | 트리거 위치를 기준으로 패널 위치를 다시 계산합니다. |

## Notes

- 패널 컨테이너에는 배경·테두리·그림자가 없습니다. 이 꾸밈은 `content` 슬롯에 넣는 내용이 맡습니다.
- 패널 컨테이너에 `role`이 없고, 트리거에 `aria-expanded`/`aria-haspopup`을 자동으로 붙이지 않습니다. 호출부가 `trigger` 슬롯의 `open`으로 직접 붙여야 합니다.
