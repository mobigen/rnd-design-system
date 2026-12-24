# Button

Button은 눌러서 저장, 제출, 삭제 같은 동작을 실행하는 요소입니다.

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
| `variant` | primary, outline, secondary, danger, ghost, inverse |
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

- `outline` 은 흰 면에 주 색 테두리와 같은 색 글자입니다. 마우스를 올리면 옅은 주 색 면이 됩니다.
- `inverse` 는 선택 막대나 메뉴 면처럼 어두운 면(`nav-bg`) 위에 놓는 글자 버튼입니다. 흰 면에서는 글자가 잘 보이지 않습니다.
- 다른 컴포넌트 안의 버튼(ADropdownMenu 트리거, APagination 이전·다음, AToast 액션, ASelectionBar 해제)도 AButton 으로 그립니다. 버튼 모양을 바꾸면 이 버튼들도 함께 바뀝니다.
- `iconOnly`는 접근성 이름을 만들어 주지 않습니다. `aria-label`을 주고, 안의 아이콘에는 `aria-hidden="true"`를 붙입니다.
