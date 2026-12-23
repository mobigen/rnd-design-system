# Button

Button은 사용자가 눌러서 저장, 제출, 삭제 같은 동작을 실행하는 요소입니다.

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
  <AButton variant="outline">Export</AButton>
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
| `variant` | primary, outline, secondary, danger, ghost |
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

- `outline` 은 흰 면에 주 색 테두리와 같은 색 글자다. 마우스를 올리면 옅은 주 색 면이 된다.
- `iconOnly`는 접근성 이름을 만들어 주지 않는다. `aria-label`을 주고, 안의 아이콘에는 `aria-hidden="true"`를 붙인다.
