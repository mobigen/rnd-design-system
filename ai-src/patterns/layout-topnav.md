title: 상단 메뉴형 레이아웃
summary: 위쪽 글로벌 메뉴와 넓은 본문으로 된 앱 전체 틀. 큰 기능 영역이 5개 안팎인 서비스

## 쓰는 경우
- 큰 기능 영역이 5개 안팎이고 하위 메뉴가 적은 서비스
- 표, 대시보드처럼 본문을 넓게 써야 하는 조회, 분석 중심 서비스

## 화면 구성
1. 전체: `flex flex-col min-h-screen bg-bg-surface`
2. 위쪽 막대: `flex items-center gap-10 h-16 px-(--layout-margin) border-b border-border-subtle`
3. 막대 왼쪽: 서비스 표시(남색 마크 `bg-nav-bg` 와 이름 `text-md font-semibold`), 이어서 `ANavigationMenu`
4. 막대 오른쪽(`ml-auto`): 알림 `AButton variant="ghost" icon-only`, 계정 `ADropdownMenu align="end"`
5. 본문: `flex flex-col gap-8 px-(--layout-margin) py-8`. 화면 예시의 내용이 들어간다

## 규칙
- 실제 앱의 가장 바깥 요소에는 `min-w-(--bp-min)`(1280px)을 준다. 이보다 좁은 화면은 가로 스크롤로 둔다. 화면 예시 코드는 문서 상자 안에 그려지므로 이 값이 없다.
- 위쪽 막대는 흰 면이다. 브랜드 색은 서비스 마크에만 쓴다. `ANavigationMenu` 가 흰 면에 맞춰 그려지기 때문이다.
- 주 메뉴는 `ANavigationMenu` 를 쓰고 `ariaLabel="주 메뉴"` 를 준다. 하위 메뉴는 `children` 으로 열고, 하위 항목에도 `value` 를 준다.
- `v-model` 은 현재 라우트에서 계산하고, 이동은 `select` 이벤트에서 `router.push` 로 한다. `href` 와 `select` 이동을 함께 쓰지 않는다.
- 계정 메뉴는 `variant="ghost"` 로 테두리를 빼고, 트리거 슬롯에는 `AAvatar size="sm"`(사진이 있으면 `src`)과 이름만 넣는다. 트리거 버튼은 컴포넌트가 그리므로 `AButton` 을 넣지 않는다.
- 알림은 `APopover`(`align="end"`, `placement="bottom"`)로 연다. 트리거 `AButton` 에 `aria-haspopup="dialog"`, `aria-expanded` 를 주고, 패널은 `role="dialog"` 와 `aria-label` 을 준다.
- 읽지 않은 알림이 있으면 종 위에 `bg-status-danger-solid` 점을 찍는다. 점은 `aria-hidden` 으로 두고 개수는 버튼 이름("알림, 읽지 않은 알림 2개")으로 읽어 준다.
- 패널 안의 목록은 `ANotificationList` 로 그린다. 항목은 `who` + `text`(누가 무엇을 했는지), `target`(대상 과제), `meta`(과제 번호 · 상태)로 채우고 `group` 은 오늘, 이번 주, 이전이다. 목록을 직접 조립하지 않는다.
- 로그아웃처럼 다른 성격의 항목은 `sections` 의 다른 구획으로 나눈다.
- 막대 안 버튼은 `size="md"` 로 맞춘다.
- 메뉴가 6개를 넘거나 묶음이 필요해지면 사이드바형 레이아웃으로 바꾼다.

## 흔한 실수
- 주 메뉴를 `AMenubar` 나 `ALineTabs` 로 만든다 → 페이지 이동은 `ANavigationMenu` 다.
- 위쪽 막대 전체를 브랜드 색으로 칠한다.
- 계정 메뉴 트리거에 `AButton` 을 넣는다.
- 아이콘만 있는 알림 버튼에 `aria-label` 을 빠뜨린다.
- 종 위 빨간 점에 개수를 숫자로만 넣고 버튼 이름에 개수를 빠뜨린다.
