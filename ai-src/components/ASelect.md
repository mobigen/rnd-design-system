category: 선택
related: ACombobox, ARadioGroup, AChoiceCard, ATagInput

## 쓰는 경우
- 폼에서 정해진 선택지 가운데 하나를 고르는 경우 (지역, 분류, 담당자)
- 선택지가 6개 이상이라 모두 펼쳐 보이기 어려운 경우
- 정해진 선택지 가운데 여러 개를 고르는 경우(`multiple`)

## 쓰지 않는 경우
- 선택지가 2 ~ 5개이고 한눈에 비교해야 하는 경우 → ARadioGroup
- 선택지마다 설명을 읽어야 고를 수 있는 경우 → AChoiceCard
- 라벨 없이 툴바에서 정렬 기준, 표시 개수를 바꾸는 경우 → ACombobox
- 정해지지 않은 값을 자유롭게 입력하는 경우 → ATagInput

## 규칙
- `label` 을 준다. 화면에 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다.
- 오류와 도움말은 `error`, `hint` 로 넘긴다. AFormField 로 감싸지 않는다.
- 선택지가 15개를 넘으면 `searchable` 을 켠다.
- `multiple` 이면 `modelValue` 는 배열이다. 빈 선택은 `[]` 로 시작한다.
- `options` 는 문자열 배열이나 `RndOption` 배열(`label`, `value`, `disabled`)이다. 값은 문자열로 전달되므로 숫자 값이 필요하면 받은 뒤 변환한다.
- 같은 폼의 다른 입력과 `size` 를 맞춘다.
