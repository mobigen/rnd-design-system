# Label

Label은 입력 요소의 이름을 표시하는 요소입니다. Input, Select, Textarea는 자체 `label` 속성으로 같은 모양의 이름을 달 수 있으므로, 주로 그 밖의 입력 요소에 이름을 붙일 때 사용됩니다. 필수 입력 표시와 비활성 상태를 지원하여 다른 입력 요소와 같은 모양을 유지합니다.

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

- `required` 는 별표만 보여준다. 별표는 보조기기에 읽히지 않으므로, 연결된 입력 요소에 `required` 나 `aria-required` 를 따로 지정해야 한다. (`AInput` · `ASelect` · `ATextarea` 는 자체 `required` prop 이 별표와 네이티브 `required` 를 함께 처리한다.)
