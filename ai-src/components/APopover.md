category: 겹쳐 띄우기
related: ADialog, ADropdownMenu, AHoverCard, ADatePicker

## 쓰는 경우
- 버튼 옆에 작은 설정, 필터 조건을 띄우는 경우
- 화면을 옮기지 않고 날짜, 색 같은 값을 잠깐 고르는 경우 (`ACalendar` 를 넣는다)
- 표의 열 표시 여부처럼 체크박스 몇 개를 모아 바꾸는 경우

## 쓰지 않는 경우
- 누르면 실행되는 동작 목록 → ADropdownMenu
- 입력 항목이 많거나 확인 버튼으로 끝나는 작업 → ADialog
- 마우스를 올렸을 때 미리 보기 → AHoverCard
- 폼 안에서 날짜 입력 → ADatePicker

## 규칙
- 열림 상태는 `v-model`(boolean)로 들고 있는다. 트리거는 `trigger` 슬롯의 `toggle` 을 클릭에 연결한다.
- 트리거 버튼에 `:aria-expanded="open"` 과 `aria-haspopup="dialog"` 를 붙인다 (`open` 은 `trigger` 슬롯 값).
- `content` 슬롯의 최상위 요소가 패널 모양을 맡는다: `bg-bg-surface border border-border-default rounded-lg shadow-elevation-2 p-4`.
- `panelWidth` 는 숫자(px)다. `content` 의 실제 폭과 같게 맞추어야 화면 가장자리 보정이 맞는다.
- 패널 안에 입력 요소가 있으면 `autoFocus` 를 켠다. 포커스가 패널로 옮겨지고 닫힐 때 트리거로 돌아온다.
- 값을 고르면 바로 닫아야 하면 `content` 슬롯의 `close` 를 호출한다.
- 툴바 오른쪽 끝 버튼에 붙일 때는 `align="end"` 로 패널이 화면 밖으로 나가지 않게 한다.
