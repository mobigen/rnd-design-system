category: 값 입력
related: ANumberInput, AFormField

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
