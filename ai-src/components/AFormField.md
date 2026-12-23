category: 값 입력
related: ACheckbox, ALabel, AInput

## 쓰는 경우
- ACheckbox 묶음처럼 라벨 기능이 없는 입력에 라벨, 도움말, 오류를 붙이는 경우
- 과제에서 직접 만든 입력 요소에 디자인 시스템과 같은 모양의 라벨과 메시지를 붙이는 경우

## 쓰지 않는 경우
- `AInput`, `ASelect`, `ATextarea`, `ANumberInput`, `ADatePicker`, `ATagInput`, `AFileUpload` → 각 컴포넌트의 `label`, `hint`, `error` prop
- 체크박스 하나(약관 동의) → ACheckbox 만 쓴다
- 라디오 묶음 → ARadioGroup (`ariaLabel`)

## 규칙
- 기본 슬롯의 `attrs` 를 입력 요소에 `v-bind="attrs"` 로 붙인다. 붙이지 않으면 라벨, 오류 문구가 입력과 연결되지 않는다.
- 묶음은 `role="group"` 요소에 `v-bind="attrs"` 와 `:aria-labelledby="labelId"` 를 준다. 라벨이 `<label for>` 라서 `div` 에는 이름이 붙지 않는다.
- 오류는 `error` 로 넘긴다. 입력 아래에 빨간 글자를 직접 그리지 않는다.
- `disabled` 는 라벨 색만 바꾼다. 안쪽 입력에도 슬롯의 `disabled` 값을 직접 넘긴다.
