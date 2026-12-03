category: 동작 실행
related: ADropdownMenu, ADataTable, AAlertDialog

## 쓰는 경우
- 파일, 표의 행, 캔버스 위 요소처럼 특정 대상에 바로 할 수 있는 동작을 우클릭으로 제공하는 경우
- 같은 동작이 버튼이나 ADropdownMenu 로도 이미 제공되고, 익숙한 사용자를 위한 빠른 경로를 더하는 경우

## 쓰지 않는 경우
- 그 동작을 실행할 다른 경로가 없는 경우 → ADropdownMenu (더보기 버튼)
- 화면 전체나 페이지에 대한 동작 → AButton 또는 ADropdownMenu
- 이름으로 명령을 찾는 경우 → ACommand

## 규칙
- 우클릭으로만 제공하지 않는다. 같은 동작을 행의 더보기 버튼(ADropdownMenu)이나 툴바 버튼으로도 둔다.
- 어느 대상에서 열렸는지 알려 주지 않는다. 대상마다 감싸거나, 감싼 안쪽 요소의 `@contextmenu` 에서 대상을 기억해 두고 `select` 에서 쓴다.
- `items` 는 한 단계 배열이다. 묶음 사이는 `{ divider: true }` 항목으로 나눈다.
- 항목에 동작을 구분할 필드(`action` 등)를 함께 넣는다. `select` 는 항목 객체를 그대로 넘기고, 메뉴는 스스로 닫힌다.
- 삭제처럼 되돌릴 수 없는 동작은 `select` 에서 바로 실행하지 않고 AAlertDialog 로 확인받는다.
- 감싸는 요소가 `div` 이므로 인라인 요소 안에 넣지 않는다. 감싼 영역 전체가 우클릭 대상이 된다.
