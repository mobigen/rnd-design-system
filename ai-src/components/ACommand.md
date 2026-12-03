category: 동작 실행
related: ADialog, ADropdownMenu, ASelect, AInput

## 쓰는 경우
- 단축키로 여는 빠른 실행 창에서 기능 이름을 입력해 바로 실행하는 경우
- 메뉴가 많은 화면에서 이름으로 기능이나 이동할 화면을 찾는 경우

## 쓰지 않는 경우
- 폼에서 정해진 선택지 가운데 값 하나를 고르는 경우 → ASelect (`searchable`)
- 목록이나 표의 데이터를 검색어로 거르는 경우 → AInput (`search`)
- 자주 쓰지 않는 동작 몇 개를 버튼 하나에 모으는 경우 → ADropdownMenu

## 규칙
- 열고 닫는 기능이 없는 패널이다. 빠른 실행 창은 ADialog 안에 넣고, 여는 단축키는 호출부가 듣는다.
- ADialog 에 넣을 때는 대화상자에 `title` 이나 `ariaLabel` 을 준다. 열리면 포커스가 입력창으로 가고, Escape 는 대화상자를 닫는다.
- `select` 를 받으면 동작을 실행하고 대화상자를 닫은 뒤 `reset()` 으로 검색어를 비운다. 선택해도 스스로 닫히거나 비워지지 않는다.
- 항목에 실행 대상을 구분할 필드(`id`, `route` 등)를 함께 넣는다. `select` 는 `items` 의 원소를 그대로 넘긴다.
- 입력창 이름이 `placeholder` 와 달라야 하면 `ariaLabel` 을 준다.
- `hint` 에는 분류("동작", "이동")나 단축키처럼 짧은 글만 넣는다.
- 항목 아이콘은 `icon` 에 `@lucide/vue` 컴포넌트를 넘긴다. 문자열 이름은 그려지지 않는다.
