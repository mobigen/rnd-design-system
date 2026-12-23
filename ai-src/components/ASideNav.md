category: 이동과 전환
related: ANavigationMenu, ABreadcrumb, ACommand, ADropdownMenu

## 쓰는 경우
- 사이드바형 레이아웃의 왼쪽 주 메뉴. 메뉴가 6개를 넘거나 과제, 관리처럼 묶음으로 나눠야 하는 업무 시스템
- 메뉴에 건수, 마감 같은 표시를 붙이거나 하위 메뉴를 펼쳐야 하는 경우

## 쓰지 않는 경우
- 메뉴가 5개 이하인 서비스의 상단 주 메뉴 → ANavigationMenu (상단 메뉴형 레이아웃)
- 한 화면 안의 영역, 모드 전환 → ALineTabs, AMenubar
- 필터, 상세처럼 본문 옆에 여는 넓은 보조 패널 → ASheet 또는 `w-(--sidebar-width)` 영역

## 규칙
- 사이드바를 토큰으로 직접 만들지 않고 ASideNav 를 쓴다. 부모는 `flex min-h-screen min-w-(--bp-min) bg-bg-surface` 이고 오른쪽에 위쪽 막대(`h-16 border-b border-border-subtle`)와 본문을 둔다.
- 위아래를 비워 두지 않는다. `title`, `subtitle`, `icon`(Lucide)으로 머리를 채우고, `user` 와 `userMenu` 로 계정 줄을 둔다. 도움말 같은 보조 링크는 `links` 에 넣는다. 계정 메뉴를 위쪽 막대에 또 두지 않는다.
- 과제나 워크스페이스를 바꿀 수 있으면 `switchable` 을 켜고 `@switch` 에서 고르는 창을 연다. 바꿀 수 없으면 끈다.
- 메뉴 검색이 있으면 `searchLabel="메뉴 검색"` 을 주고 `@search` 에서 ACommand 를 연다. 단축키를 표시하면 키 동작도 호출부가 만든다.
- `v-model` 은 현재 위치 항목의 `value` 다. 실제 앱에서는 현재 라우트에서 계산해 넘긴다. 클릭으로만 바꾸면 새로 고침 뒤 표시가 어긋난다.
- 라우터를 쓰면 항목에 `href` 를 넣고 `@select="(item, e) => { e.preventDefault(); router.push(item.href) }"` 로 이동한다.
- 메뉴 끝에는 건수 `count` 또는 놓치면 안 되는 표시 `badge`("D-3", 기본 `danger`) 하나만 둔다. 모든 메뉴에 숫자를 붙이지 않는다.
- 하위 메뉴는 `children` 으로 넣는다. 하위 메뉴가 있는 항목 자체는 이동하지 않는다(펼침 버튼).
- 화면을 스크롤해도 메뉴를 붙잡아 두려면 `class="sticky top-0 h-screen"` 을 준다.
- 머리, 검색 자리, 아래쪽을 다르게 그려야 할 때만 `header`, `top`, `footer` 슬롯을 쓴다.
