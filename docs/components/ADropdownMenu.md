# Dropdown Menu

Dropdown Menu는 버튼을 누르면 아래로 펼쳐지는 동작 메뉴입니다.

## State

<ClientOnly><Playground name="ADropdownMenu" /></ClientOnly>

## Code

```vue
<script setup>
import { User, CreditCard, LogOut, Ellipsis } from '@lucide/vue'
import { ADropdownMenu } from '@mobigen/rnd-design-system'

const sections = [
  [
    { label: 'Profile', kbd: '⇧⌘P', icon: User },
    { label: 'Billing', kbd: '⌘B', icon: CreditCard, disabled: true }
  ],
  [{ label: 'Log out', kbd: '⇧⌘Q', icon: LogOut }]
]

function onSelect(item) {
  // item은 sections 안의 원소
}
</script>

<template>
  <ADropdownMenu label="Open Menu" heading="My Account" :sections="sections" @select="onSelect" />

  <!-- 표의 행 메뉴: 정사각 아이콘 트리거 -->
  <ADropdownMenu icon-only size="sm" variant="ghost" align="end" aria-label="고객 DB 관리" :sections="sections" @select="onSelect">
    <template #trigger><Ellipsis :size="16" aria-hidden="true" /></template>
  </ADropdownMenu>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `label` | String |
| `heading` | String |
| `sections` | `Array` (`{ label, kbd, disabled, icon }[][]`) (필수) |
| `disabled` | true, false |
| `size` | sm, md, lg, xl (기본 xl) |
| `variant` | secondary, ghost (기본 secondary) |
| `ariaLabel` | String |
| `iconOnly` | true, false |
| `width` | String |
| `align` | start, end |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `select` | 선택된 항목 객체 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `trigger` | 없음 |

## Notes

- `size` 는 트리거 높이, 좌우 여백, 글자 크기를 같은 값의 AButton `size` 와 맞춥니다. 툴바에서 AButton 과 나란히 놓을 때 같은 값을 줍니다.
- `ariaLabel` 은 트리거 버튼의 접근성 이름입니다. `trigger` 슬롯에 글자 없이 아이콘만 넣을 때 줍니다.
- `iconOnly` 를 켜면 트리거가 좌우 여백 없이 높이와 같은 폭의 정사각형이 됩니다. 표의 행 메뉴처럼 `trigger` 슬롯에 아이콘 하나만 넣을 때 쓰고, `ariaLabel` 을 함께 줍니다.
