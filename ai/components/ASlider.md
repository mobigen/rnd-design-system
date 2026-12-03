<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ASlider

Slider는 손잡이를 끌어 정해진 범위 안에서 값을 고르는 요소입니다. 주로 음량, 투명도, 비율처럼 정확한 숫자보다 대략적인 크기가 중요한 값에 사용됩니다. 끄는 동안 값이 바로 반영되어 사용자가 결과를 보면서 조정할 수 있습니다.

- 분류: 값 입력
- 관련: [ANumberInput](ANumberInput.md), [AFormField](AFormField.md)

## 쓰는 경우

- 음량, 투명도, 비율처럼 정확한 숫자보다 대략적인 크기가 중요한 값
- 끄는 동안 결과를 바로 보면서 조정해야 하는 값

## 쓰지 않는 경우

- 정확한 숫자를 입력해야 하는 경우 → ANumberInput
- 최솟값과 최댓값 두 개를 고르는 범위 → ANumberInput 두 개
- 몇 개의 정해진 단계 중 하나를 고르는 경우 → ASegmentedControl 또는 ARadioGroup

## 규칙

- `label` prop 이 없다. 항상 `ariaLabel` 을 준다. 화면에 라벨을 보일 때도 같은 문구로 준다.
- `v-model` 값은 숫자 하나다. 범위는 `min`, `max`, 간격은 `step` 으로 정한다.
- 끄는 동안 값이 계속 바뀐다. 값이 바뀔 때마다 서버를 호출하지 말고, 호출부가 지연 처리하거나 저장 버튼으로 반영한다.
- 현재 값이 중요하면 `showValue` 를 켜고, 단위나 자릿수는 `formatValue` 함수로 만든다(`(v) => v + '%'`).
- 폭은 부모 요소의 폭을 따른다. 부모에 폭을 정해 둔다.

## 타입

```ts
interface ASliderProps {
  modelValue?: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  ariaLabel?: string
  /** 참이면 오른쪽에 현재 값을 숫자로 보여준다 */
  showValue?: boolean
  /** 표시할 문자열을 만드는 함수(단위·자릿수 등). showValue 일 때만 쓰이며, 같은 글을 보조기기에도 읽어 준다 */
  formatValue?: (value: number) => string
}

interface ASliderEmits {
  'update:modelValue': (value: number) => void
}
```

## 예시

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

## 참고

- `showValue`를 켜면 `formatValue`로 만든 글이 화면 표시와 함께 보조기기에도 값으로 읽힌다(`aria-valuetext`).

## 알려진 한계

- 그려진 손잡이(20px)와 브라우저 네이티브 손잡이의 크기가 달라, 클릭한 위치와 손잡이 위치가 몇 픽셀 어긋날 수 있다(확인 필요).
