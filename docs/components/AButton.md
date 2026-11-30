# Button

Button은 사용자가 눌러서 저장, 제출, 삭제 같은 동작을 실행하는 요소입니다. 한 화면의 가장 중요한 동작에는 `primary`를, 보조 동작에는 `secondary`나 `ghost`를, 되돌리기 어려운 동작에는 `danger`를 사용합니다. 종류별로 강조 정도가 달라 사용자가 화면에서 먼저 할 일을 자연스럽게 알아볼 수 있습니다.

## State

<ClientOnly><Playground name="AButton" /></ClientOnly>

## Code

```vue
<script setup>
import { ChevronRight, Plus, X } from '@lucide/vue'
import { AButton } from '@mobigen/rnd-design-system'
</script>

<template>
  <AButton variant="primary" @click="save">Save changes</AButton>
  <AButton variant="secondary">Cancel</AButton>
  <AButton variant="primary" disabled>Disabled</AButton>
  <AButton variant="danger" size="md">Delete</AButton>
  <AButton variant="ghost" size="sm">More</AButton>
  <AButton><Plus aria-hidden="true" :size="16" />추가</AButton>
  <AButton variant="secondary">다음<ChevronRight aria-hidden="true" :size="16" /></AButton>
  <AButton icon-only variant="secondary" aria-label="닫기"><X aria-hidden="true" :size="20" /></AButton>
  <AButton :loading="saving">Saving</AButton>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `variant` | primary, secondary, danger, ghost |
| `size` | sm, md, lg, xl |
| `disabled` | true, false |
| `loading` | true, false |
| `iconOnly` | true, false |
| `type` | button, submit, reset |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `click` | MouseEvent |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- `iconOnly`는 접근성 이름을 만들어 주지 않는다. `aria-label`을 주고, 안의 아이콘에는 `aria-hidden="true"`를 붙인다.
