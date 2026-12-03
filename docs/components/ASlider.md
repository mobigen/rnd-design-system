# Slider

Slider는 손잡이를 끌어 정해진 범위 안에서 값을 고르는 요소입니다. 주로 음량, 투명도, 비율처럼 정확한 숫자보다 대략적인 크기가 중요한 값에 사용됩니다. 끄는 동안 값이 바로 반영되어 사용자가 결과를 보면서 조정할 수 있습니다.

## State

<ClientOnly><Playground name="ASlider" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ASlider } from '@mobigen/rnd-design-system'

const volume = ref(50)
</script>

<template>
  <ASlider v-model="volume" :min="0" :max="100" :step="5" aria-label="음량" />
  <ASlider :model-value="50" disabled aria-label="비활성" />
  <ASlider v-model="volume" show-value aria-label="음량" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | Number |
| `min` | Number |
| `max` | Number |
| `step` | Number |
| `disabled` | true, false |
| `ariaLabel` | String |
| `showValue` | true, false |
| `formatValue` | `Function` (`(value: number) => string`) |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | Number |

## Notes

- `showValue`를 켜면 `formatValue`로 만든 글이 화면 표시와 함께 보조기기에도 값으로 읽힌다(`aria-valuetext`).
