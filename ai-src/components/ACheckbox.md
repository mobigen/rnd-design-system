category: 선택
related: ASwitch, AFormField, ARadioGroup, ASelect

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
- 전체 선택 체크박스에는 모두 골랐을 때 `modelValue` 를, 일부만 골랐을 때 `indeterminate` 를 참으로 계산해 넘긴다. 누르면 하위 항목을 모두 고르거나 푸는 처리는 호출부가 한다.
