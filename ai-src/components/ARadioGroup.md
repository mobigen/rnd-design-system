category: 선택
related: ASelect, ASegmentedControl, AChoiceCard, AFormField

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
- 기본 선택이 있는 설정이면 초기값을 준다. 반드시 직접 골라야 하는 질문이면 `null` 로 두고 저장 전에 확인한다.
- 선택지가 짧고 2 ~ 3개면 `orientation="horizontal"` 을 쓴다. 기본은 세로다.
- 전체를 막을 때는 옵션마다 막지 말고 `disabled` prop 을 켠다.
