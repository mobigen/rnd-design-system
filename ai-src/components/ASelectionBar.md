category: 동작 실행
related: AButton, ACheckbox, ADataTable, AAlertDialog, ADropdownMenu

## 쓰는 경우
- 목록에서 여러 항목을 골라 한꺼번에 내려받기, 삭제, 이동하는 경우
- 선택한 개수를 계속 보여 주며 일괄 동작 버튼을 두는 경우

## 쓰지 않는 경우
- 항목 하나에 하는 동작 → 행 안의 AButton `size="sm"` 또는 ADropdownMenu
- 선택과 상관없는 목록 전체 동작 (새로 만들기, 전체 내보내기) → 목록 위 AButton
- 일괄 동작이 많은 경우 → 자주 쓰는 것만 AButton 으로 두고 나머지는 ADropdownMenu 로 묶는다

## 규칙
- `count` 에 선택한 개수를 넘긴다. 0 이면 사라지므로 `v-if` 로 따로 감싸지 않는다.
- 선택 해제는 `clearLabel="선택 해제"` 를 주고 `@clear` 에서 호출부가 선택 목록을 비운다.
- 동작 버튼은 기본 슬롯에 `AButton variant="secondary"` 로 넣는다. 막대가 남색 면이라 같은 계열인 `primary` 는 묻히므로 쓰지 않는다. 삭제는 `variant="danger"` 와 AAlertDialog 확인을 거친다.
- 개수 뒤 문구는 `label` 로 바꾼다. 기본값은 "건 선택됨" 이다.
- 페이지 이동, 필터 변경으로 목록이 바뀌면 선택을 비울지 유지할지 정하고 `count` 를 그에 맞춘다.
- 막대는 화면 아래에 떠서 페이지 맨 아래를 가린다. 컴포넌트를 목록 맨 아래(APagination 뒤)에 두면 막대가 떠 있는 동안만 그 자리에 막대 높이만큼 빈 공간이 생긴다. 그래서 내용이 가려지지 않는다. 호출부가 `pb-20` 같은 여백을 따로 두지 않는다.
- 표에서 고를 때는 `ADataTable` 에 `multiple` 을 켜고 `v-model` 배열의 `length` 를 `count` 로 넘긴다. 체크박스를 따로 만들지 않는다.
