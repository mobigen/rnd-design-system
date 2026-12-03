category: 이동과 전환
related: AMenubar, ALineTabs, ABreadcrumb

## 쓰는 경우
- 화면 상단에 놓는 서비스의 주 메뉴
- 큰 기능 영역 사이를 이동하고, 일부 항목에 하위 메뉴가 있는 경우

## 쓰지 않는 경우
- 한 화면 안에서 작업 영역, 모드만 바꾸는 경우 → AMenubar
- 한 대상의 여러 정보를 나눠 보는 경우 → ALineTabs
- 보기 방식 2 ~ 3개 전환 → ASegmentedControl
- 현재 위치까지의 경로 표시 → ABreadcrumb

## 규칙
- `ariaLabel` 을 준다("주 메뉴"). 한 화면에 `nav` 가 둘 이상이면 서로 다른 이름을 쓴다.
- `items` 는 `{ label, value, href, disabled, children }` 배열이다. `children` 이 있는 항목은 하위 메뉴만 열고 자신은 선택되지 않는다.
- `v-model` 은 현재 위치의 `value` 다. 하위 항목이 현재 위치면 부모 항목도 강조된다. 하위 항목에도 `value` 를 준다.
- 라우터를 쓰면 `select` 이벤트에서 `router.push` 하고, 라우트가 바뀔 때 `v-model` 값을 맞춘다. 새로 고침 뒤 위치가 맞으려면 현재 라우트에서 값을 계산한다.
- `href` 를 준 항목은 `<a>` 로 그려진다. 같은 항목에서 `href` 와 `select` 처리로 두 번 이동하지 않게 한쪽만 쓴다.
- 앱 셸의 상단 막대 안에 둔다. 상단 막대는 시스템에 없으므로 `bg-bg-surface border-b border-border-default` 로 조합한다.
