<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ARadioGroup

Radio Group은 여러 선택지 중 하나만 고르게 하는 선택 요소입니다. 주로 선택지가 두세 개에서 대여섯 개 정도이고 모든 선택지를 한눈에 보여 줘야 할 때 사용됩니다. 드롭다운과 달리 선택지가 모두 펼쳐져 있어 사용자가 비교한 뒤 바로 고를 수 있습니다.

- 분류: 선택
- 관련: [ASelect](ASelect.md), [ASegmentedControl](ASegmentedControl.md), [AChoiceCard](AChoiceCard.md), [AFormField](AFormField.md)

## 쓰는 경우

- 폼에서 선택지 2 ~ 5개 가운데 하나를 고르고, 모두 펼쳐 비교해야 하는 경우
- 저장 버튼을 눌러야 적용되는 단일 선택 설정

## 쓰지 않는 경우

- 선택지가 6개 이상 → ASelect
- 선택지마다 설명을 읽어야 고를 수 있는 경우 → AChoiceCard
- 화면 보기 방식 2 ~ 3개를 바로 바꾸는 경우 → ASegmentedControl
- 켜고 끄기 하나 → ASwitch 또는 ACheckbox

## 규칙

- 묶음 이름이 필요하다. 화면에 보이면 AFormField 로 감싸고 `:aria-labelledby="labelId"` 를, 보이지 않으면 `ariaLabel` 을 준다.
- AFormField 로 감쌀 때 오류와 도움말을 읽게 하려면 슬롯의 `describedBy` 를 `aria-describedby` 로 넘긴다.
- `options` 는 `{ value, label, disabled }` 배열이다. `v-model` 은 선택한 `value` 이고 `===` 로 비교하므로 숫자와 문자열을 섞지 않는다.
- 기본 선택이 있는 설정이면 초기값을 준다. 사용자가 반드시 직접 골라야 하는 질문이면 `null` 로 두고 저장 전에 확인한다.
- 선택지가 짧고 2 ~ 3개면 `orientation="horizontal"` 을 쓴다. 기본은 세로다.
- 전체를 막을 때는 옵션마다가 아니라 `disabled` 를 켠다.

## 타입

```ts
interface ARadioGroupProps {
  modelValue?: string | number | null
  options: RndOption[]
  ariaLabel?: string
  /** form 으로 제출할 때의 필드 이름. 지정하지 않으면 그룹마다 고유한 값이 자동 생성된다 */
  name?: string
  orientation?: 'vertical' | 'horizontal'
  /** 참이면 모든 옵션이 비활성이 된다 */
  disabled?: boolean
}

interface ARadioGroupEmits {
  'update:modelValue': (value: string | number | null) => void
}

/** 선택지 (Select, Combobox, RadioGroup, SegmentedControl) */
interface RndOption {
  value: RndValue
  label: string
  disabled?: boolean
}

type RndValue = string | number
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ARadioGroup } from '@mobigen/rnd-design-system'

const value = ref('comfortable')
const options = [
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
  { value: 'disabled', label: 'Disabled', disabled: true }
]
</script>

<template>
  <ARadioGroup v-model="value" :options="options" />
  <ARadioGroup v-model="value" :options="options" orientation="horizontal" />
</template>
```
