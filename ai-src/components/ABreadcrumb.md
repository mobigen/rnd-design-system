category: 이동과 전환
related: ANavigationMenu, AStepper, ALineTabs

## 쓰는 경우
- 메뉴가 여러 단계로 깊은 관리 화면에서 페이지 제목 위에 현재 위치를 보여 주는 경우
- 상세 화면에서 상위 목록으로 바로 돌아갈 경로가 필요한 경우

## 쓰지 않는 경우
- 서비스의 큰 기능 영역 사이 이동 → ANavigationMenu
- 순서대로 진행하는 단계 표시 → AStepper
- 같은 화면 안의 영역 전환 → ALineTabs

## 규칙
- `items` 는 최상위부터 현재 페이지까지 순서대로 `{ label, href }` 를 넣는다. 마지막 항목은 링크로 그리지 않으므로 `href` 가 필요 없다.
- 중간 항목에 `href` 가 없으면 링크가 아닌 글자로 보인다. 이동할 수 있는 상위 단계에는 `href` 를 준다.
- Vue Router 를 쓰면 `@select="(item, e) => { e.preventDefault(); router.push(item.href) }"` 로 이동한다.
- `maxItems` 는 3 이상일 때만 가운데를 접는다. 1, 2 는 0 과 같이 접지 않는다.
- 페이지 제목 바로 위에 두고, 마지막 항목은 페이지 제목과 같은 문구로 쓴다.
