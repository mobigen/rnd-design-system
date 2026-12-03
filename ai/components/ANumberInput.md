<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ANumberInput

Number Input은 숫자만 입력받고 위아래 버튼이나 화살표 키로 값을 조금씩 바꿀 수 있는 입력칸입니다. 주로 수집 주기, 임계값, 개수처럼 범위가 정해진 수치를 설정하는 화면에 사용됩니다. 최솟값과 최댓값을 넘는 값은 입력을 마칠 때 범위 안으로 맞춰집니다.

- 분류: 값 입력
- 관련: [AInput](AInput.md), [ASlider](ASlider.md), [ASelect](ASelect.md)

## 쓰는 경우

- 개수, 주기, 임계값처럼 계산에 쓰는 숫자
- 최솟값, 최댓값, 증감 단위가 정해진 수치
- 단위(`unit`)를 붙여 보여 줘야 하는 수치 (분, %, MB)

## 쓰지 않는 경우

- 전화번호, 우편번호, 사업자번호처럼 숫자로 된 식별자 → AInput
- 정확한 값보다 대략적인 비율, 크기 → ASlider
- 정해진 몇 개의 값 중 하나 (10, 20, 50) → ASelect

## 규칙

- `label` 을 준다. 표 셀처럼 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다.
- `v-model` 은 `number | null` 이다. 초기값을 문자열로 주지 않는다. 비어 있으면 `null` 이므로 저장 전에 확인한다.
- 범위가 있으면 `min`, `max` 를 준다. 범위 밖 값을 막는 별도 검사를 만들지 않는다.
- 소수가 필요하면 `step` 과 `precision` 을 함께 준다 (`:step="0.1" :precision="1"`).
- 단위는 `unit` 으로 넘긴다. 라벨이나 값에 단위를 섞지 않는다.
- 금액, 수량처럼 자릿수를 비교하는 값은 `align="right"` 로 둔다.
- 값은 입력 중이 아니라 포커스가 빠지거나 Enter 를 누를 때 바뀐다. `update:modelValue` 로 입력 중 실시간 계산을 하지 않는다.
- 같은 폼의 다른 입력과 `size` 를 맞춘다. 기본값은 `xl` 이다.

## 타입

```ts
interface ANumberInputProps {
  /** 비어 있으면 null */
  modelValue?: number | null
  min?: number | null
  max?: number | null
  step?: number
  /** 소수점 아래 자릿수. 지정하면 그 자리에서 반올림한다 */
  precision?: number | null
  /** 숫자 뒤에 붙는 단위 (예: %, 건, MB) */
  unit?: string
  align?: 'left' | 'right'
  label?: string
  ariaLabel?: string
  id?: string
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  incrementLabel?: string
  decrementLabel?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

interface ANumberInputEmits {
  'update:modelValue': (value: number | null) => void
}

interface ANumberInputExposed {
  focus: () => void
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ANumberInput } from '@mobigen/rnd-design-system'

const interval = ref(20)
</script>

<template>
  <ANumberInput v-model="interval" label="수집 주기" unit="분" :min="5" :max="60" :step="5" />
</template>
```

## 참고

- 값은 입력칸에서 포커스가 빠지거나 Enter를 누를 때 반영된다. 숫자가 아닌 글자를 넣으면 이전 값으로 돌아간다.
- 입력칸을 비우면 `null`이 된다. 필수 값이면 사용하는 쪽에서 확인한다.
- 위아래 화살표 키로 `step`만큼 바꿀 수 있다. 증감 버튼은 마우스용이라 Tab으로 이동하지 않는다.
