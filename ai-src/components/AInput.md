category: 값 입력
related: ATextarea, ANumberInput, ATagInput, ASelect

## 쓰는 경우
- 이름, 이메일, 제목처럼 한 줄 글자를 받는 폼 항목
- 목록이나 표 위의 검색어 입력(`search`)

## 쓰지 않는 경우
- 여러 줄 글자 → ATextarea
- 숫자, 범위가 정해진 수치 → ANumberInput
- 키워드, 수신자처럼 짧은 값 여러 개 → ATagInput
- 날짜 → ADatePicker

## 규칙
- `label` 을 준다. 툴바 검색처럼 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다. `placeholder` 는 이름을 대신하지 않는다.
- 오류와 도움말은 `error`, `hint` 로 넘긴다. `AFormField` 로 감싸지 않는다.
- `name`, `autocomplete`, `maxlength`, `inputmode` 같은 속성은 그대로 주면 `<input>` 에 붙는다.
- 검색 입력은 `search` 와 `clearable` 을 함께 켜고, `clear` 이벤트에서 결과를 처음 상태로 되돌린다.
- 페이지나 패널 위쪽에 홀로 놓이는 검색창은 `variant="filled"` 로 둔다. 폼 안의 입력, 필터 칩이나 버튼과 한 줄에 놓인 검색은 `outline`(기본) 그대로 둔다.
- 같은 폼의 다른 입력과 `size` 를 맞춘다. 툴바나 표 위에서는 주변 버튼 높이에 맞춰 줄인다.
- 비밀번호는 `type="password"` 와 `autocomplete` 를 준다.
