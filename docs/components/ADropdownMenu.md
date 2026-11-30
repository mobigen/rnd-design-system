# Dropdown Menu

Dropdown Menu는 버튼을 누르면 아래로 펼쳐지는 동작 메뉴입니다. 주로 계정 메뉴나 더보기 메뉴처럼 자주 쓰지 않는 동작을 한곳에 모아 둘 때 사용됩니다. 항목을 구획으로 나누고 아이콘과 단축키를 함께 표시할 수 있어 메뉴가 길어져도 원하는 항목을 쉽게 찾을 수 있습니다.

## State

<ClientOnly><Playground name="ADropdownMenu" /></ClientOnly>

## Code

```vue
<script setup>
import { User, CreditCard, LogOut } from '@lucide/vue'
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
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `label` | String |
| `heading` | String |
| `sections` | `Array` (`{ label, kbd, disabled, icon }[][]`) (필수) |
| `disabled` | true, false |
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
