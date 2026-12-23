# Label

Label은 입력 요소의 이름을 표시하는 이름표입니다.

## State

<ClientOnly><Playground name="ALabel" /></ClientOnly>

## Code

```vue
<script setup>
import { ALabel } from '@mobigen/rnd-design-system'
</script>

<template>
  <ALabel html-for="notify">알림 받기</ALabel>
  <ALabel disabled>비활성</ALabel>
  <ALabel html-for="owner" required>담당자</ALabel>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `htmlFor` | String |
| `disabled` | true, false |
| `required` | true, false |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- `required` 는 별표만 보여 줍니다. 별표는 보조기기가 읽지 않으므로 연결된 입력 요소에 `required` 나 `aria-required` 를 따로 붙여야 합니다. `AInput`, `ASelect`, `ATextarea` 는 자체 `required` prop 이 별표와 네이티브 `required` 를 함께 처리합니다.
