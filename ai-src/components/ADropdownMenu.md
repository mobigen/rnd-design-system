category: 동작 실행
related: AButton, AContextMenu, AAlertDialog, AMenubar

## 쓰는 경우
- 계정 메뉴, 더보기 메뉴처럼 자주 쓰지 않는 동작을 버튼 하나에 모으는 경우
- 카드나 표의 행에 동작이 셋 이상이라 버튼을 나열하기 어려운 경우

## 쓰지 않는 경우
- 동작이 한두 개인 경우 → AButton 을 그대로 둔다
- 값 하나를 골라 폼에 저장하는 경우 → ASelect
- 라벨 없이 정렬 기준, 표시 개수를 바꾸는 경우 → ACombobox
- 다른 페이지로 이동하는 주 메뉴 → ANavigationMenu

## 규칙
- `sections` 는 배열의 배열이다. 구획이 하나여도 `[[...]]` 로 넘기고, 구획 사이에 구분선이 그려진다.
- 항목에 동작을 구분할 필드(`action` 등)를 함께 넣고 `select` 에서 나눠 처리한다. `select` 는 항목 객체를 그대로 넘긴다.
- 트리거는 컴포넌트가 그리는 버튼이다. `trigger` 슬롯에는 글자나 아이콘만 넣고 AButton 을 넣지 않는다(버튼 안에 버튼이 된다).
- 아이콘만 있는 트리거는 `iconOnly` 를 켜서 정사각형으로 만든다. `trigger` 슬롯의 아이콘에는 `aria-hidden="true"` 를 붙이고 `ariaLabel` 로 이름을 준다. 표의 행 메뉴는 행을 구분하도록 `ariaLabel` 에 행 이름을 넣는다("고객 DB 관리").
- 표의 행 메뉴는 `iconOnly size="sm" variant="ghost" align="end"` 에 `Ellipsis` 아이콘(16px)을 넣는다. 관리 열 너비는 `'48px'` 정도면 된다.
- AButton 과 나란히 놓으면 `size` 를 그 AButton 과 같은 값으로 준다. 기본은 `xl` 이다.
- 오른쪽 끝에 놓인 트리거는 `align="end"` 로 메뉴 오른쪽 끝을 트리거에 맞춘다.
- 위쪽 막대의 계정 메뉴처럼 아이콘 버튼 옆에 놓는 트리거는 `variant="ghost"` 로 테두리를 뺀다.
- 삭제처럼 되돌릴 수 없는 항목은 맨 아래 구획에 두고, 고르면 AAlertDialog 로 확인받은 뒤 실행한다.
- 항목 아이콘은 `icon` 에 `@lucide/vue` 컴포넌트를 넘긴다. `kbd` 는 표시용 글자이고 단축키 동작은 호출부가 만든다.
