# Switch

Switch는 설정을 켜고 끄는 요소입니다. 주로 알림 받기나 자동 저장처럼 저장 버튼 없이 누르는 즉시 적용되는 설정에 사용됩니다. 켜짐과 꺼짐 상태가 모양으로 분명하게 구분되어 현재 설정 상태를 바로 알 수 있습니다.

## State

<ClientOnly><Playground name="ASwitch" /></ClientOnly>

## Examples

<Demo name="ASwitch" />

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ASwitch } from '@mobigen/rnd-design-system'

const on = ref(true)
</script>

<template>
  <ASwitch v-model="on">Switch</ASwitch>
  <ASwitch :model-value="false" disabled>Disabled</ASwitch>
  <ASwitch v-model="on" name="autosave" value="yes">폼으로 제출</ASwitch>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | true, false |
| `disabled` | true, false |
| `name` | String |
| `value` | String |
| `offValue` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | Boolean |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- `class`, `style`은 바깥 label에, `aria-label`, `id` 같은 나머지 속성은 실제 스위치 버튼에 전달된다. 라벨 문구 없이 쓸 때는 `aria-label`을 준다.
- `name`이 있으면 숨은 `<input type="hidden">`으로 값을 제출한다. 켜져 있으면 `value`를, 꺼져 있으면 `offValue`가 지정된 경우에만 `offValue`를 싣는다. `offValue`가 없으면 네이티브 checkbox처럼 꺼졌을 때 아무 값도 제출되지 않는다.
- 폼 값은 숨은 input으로 제출한다. 네이티브 checkbox가 아니므로 `required` 검증이나 `<form>` reset에는 반응하지 않는다.
