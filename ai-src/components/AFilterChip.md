category: 선택
related: ASegmentedControl, ACheckbox, APopover, AEmptyState

## 쓰는 경우
- 검색 결과나 목록 위에서 유형, 상태, 분야 같은 조건을 켜고 끄며 결과를 좁히는 경우
- 값마다 결과 개수를 함께 보여 주고 싶은 경우(`count`)
- 같은 묶음에서 하나만 고르는 크기, 기간 같은 조건(`radio`)

## 쓰지 않는 경우
- 폼에서 값을 골라 저장하는 경우 → ACheckbox 묶음 또는 ARadioGroup
- 목록과 격자처럼 보기 방식을 바꾸는 경우 → ASegmentedControl
- 조건이 많아 한 줄에 다 놓을 수 없는 경우 → APopover 안에 ACheckbox 묶음

## 규칙
- 선택 상태를 갖지 않는다. 호출부가 선택값 배열을 두고 `active` 를 계산하며, `click` 에서 그 배열을 바꾼다.
- 한 묶음의 칩은 `role="group"` 과 `aria-label`(예: "분야")을 준 요소로 감싼다.
- `radio` 칩은 `role="radiogroup"` 과 `aria-label` 을 준 요소로 감싸고, `click` 에서 다른 칩의 `active` 를 끈다.
- `count` 는 숫자로 넘긴다. 개수를 보이지 않을 때는 prop 을 빼거나 `null` 로 둔다.
- `disabled` 는 고르면 결과가 0건이 되는 값에 쓴다. 이미 켜진 칩은 끌 수 있도록 `disabled` 를 주지 않는다.
- 결과가 0건이 되면 목록 자리에 AEmptyState 와 "조건 모두 해제" 버튼을 둔다.
- 기본 모양(`outline`)을 쓴다. 칩이 3~4개 이하로 적거나 `radio` 묶음이라 고른 값을 강하게 보여야 할 때만 `variant="solid"` 를 쓴다. 한 화면의 칩 묶음은 같은 모양으로 맞춘다.
