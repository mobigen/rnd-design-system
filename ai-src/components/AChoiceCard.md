category: 선택
related: ARadioGroup, ASelect, AFormField

## 쓰는 경우
- 요금제, 배포 방식, 데이터 유형처럼 고르기 전에 설명을 읽어야 하는 선택(`multiple` 이면 여러 개)
- 선택지마다 고를 수 없는 이유를 함께 보여 줘야 하는 경우

## 쓰지 않는 경우
- 설명 없이 2 ~ 5개 중 하나를 고르는 경우 → ARadioGroup
- 선택지가 6개 이상인 경우 → ASelect
- 설명 없이 여러 개를 고르는 경우 → ACheckbox
- 보기 방식 전환 → ASegmentedControl

## 규칙
- `options` 항목은 `{ value, title, description, disabled }` 다. 다른 선택 컴포넌트의 `label` 이 아니라 `title` 을 쓴다.
- 기본은 하나만 고른다. `v-model` 은 고른 옵션의 `value` 그대로이고, 아직 고르지 않았으면 `null` 이다. `===` 로 비교하므로 숫자와 문자열을 섞지 않는다.
- 설명을 읽고 여러 개를 고르는 경우(배포 대상, 수집할 데이터 유형)에는 `multiple` 을 주고 `v-model` 을 배열(`[]`)로 시작한다.
- 접근성 이름은 `ariaLabel` 로 준다. 화면에 라벨을 보이려면 `AFormField` 로 감싸고 슬롯의 `labelId` 를 `:aria-labelledby="labelId"` 로 넘긴다.
- 고를 수 없는 선택지는 `disabled: true` 로 두고 `description` 에 그 이유를 쓴다.
- 카드 안에 링크나 버튼을 넣는 슬롯이 없다. 자세한 안내 링크는 카드 묶음 밖에 둔다.
