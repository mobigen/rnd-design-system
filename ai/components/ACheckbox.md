<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ACheckbox

Checkbox는 항목을 선택하거나 해제하는 요소입니다. 주로 약관 동의, 알림 설정, 목록에서 여러 항목 고르기처럼 각각 독립적으로 켜고 끄는 값에 사용됩니다. 일부만 선택된 상태를 표시할 수 있어 전체 선택과 하위 항목을 함께 다룰 때도 상태를 정확하게 보여 줍니다.

- 분류: 선택
- 관련: [ASwitch](ASwitch.md), [AFormField](AFormField.md), [ARadioGroup](ARadioGroup.md), [ASelect](ASelect.md)

## 쓰는 경우

- 저장 버튼을 눌러야 적용되는 켜고 끄기, 약관 동의
- 여러 선택지 중 여러 개를 고르는 묶음(`AFormField` 로 감쌈)
- 전체 선택과 하위 항목 선택을 함께 다루는 경우(`indeterminate`)

## 쓰지 않는 경우

- 누르는 즉시 적용되는 설정 → ASwitch
- 여러 개 중 하나만 고르는 경우 → ARadioGroup
- 선택지가 많아 모두 펼치기 어려운 경우 → ASelect `multiple`
- 목록 위에서 조건을 켜고 끄며 결과를 좁히는 경우 → AFilterChip

## 규칙

- 라벨 글자는 기본 슬롯에 넣는다. `label` prop 은 없다. 글자 없이 쓰는 경우(표의 행 선택)에는 `aria-label` 을 준다.
- `v-model` 은 `boolean` 하나다. 고른 값을 배열로 모으려면 `:model-value="selected.includes(id)"` 와 `@update:model-value` 에서 배열에 넣고 빼기를 직접 구현한다.
- 묶음은 `AFormField` 로 감싸고, 슬롯 값으로 `<div role="group" v-bind="attrs" :aria-labelledby="labelId">` 를 만들어 그 안에 둔다. `attrs` 가 도움말과 오류 문구를 묶음에 연결한다.
- 오류와 도움말 prop 이 없다. 필수 동의 같은 오류는 감싼 `AFormField` 의 `error` 로 보여 준다.
- 전체 선택 체크박스는 모두 골랐을 때 `modelValue` 를, 일부만 골랐을 때 `indeterminate` 를 참으로 계산해 넘기고, 누르면 하위 항목 전체를 고르거나 푸는 처리를 호출부가 한다.

## 타입

```ts
interface ACheckboxProps {
  modelValue?: boolean
  disabled?: boolean
  /** 일부만 선택된 중간 상태. 참이면 체크 대신 가로선을 보여준다 */
  indeterminate?: boolean
}

interface ACheckboxEmits {
  'update:modelValue': (value: boolean) => void
}

interface ACheckboxSlots {
  default?: (props: Record<string, never>) => any
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ACheckbox } from '@mobigen/rnd-design-system'

const checked = ref(true)
</script>

<template>
  <ACheckbox v-model="checked">Checkbox</ACheckbox>
  <ACheckbox :model-value="false" disabled>Disabled</ACheckbox>
  <ACheckbox :model-value="false" indeterminate>Some selected</ACheckbox>
</template>
```

## 참고

- `indeterminate`는 호출부가 계산해서 넘긴다. 하위 체크박스 묶음과 자동으로 연동되지 않는다.
- `modelValue`가 `Boolean`만 지원한다. `value` 속성을 줘도 폼 제출용으로 `<input>`에 전달될 뿐, 여러 체크박스를 배열 `v-model` 하나에 묶을 수는 없다.
