title: 사이드바형 레이아웃
summary: 흰 세로 메뉴와 흰 본문으로 된 앱 전체 틀. 메뉴가 많고 묶음이 필요한 업무 시스템

## 쓰는 경우
- 메뉴가 6개를 넘거나 과제, 관리처럼 묶음으로 나눠야 하는 서비스
- 계정, 권한 관리 같은 관리 기능이 많은 업무 시스템

## 화면 구성
1. 전체: `flex min-h-screen bg-bg-surface`
2. 사이드바: `ASideNav`. `title`(과제 이름), `subtitle`(서비스 이름·연도), `icon`, `switchable`, `searchLabel="메뉴 검색"`, `links`(도움말, 새 소식), `user`, `userMenu` 를 모두 채운다
3. 오른쪽: 위쪽 막대(`h-16 px-(--layout-margin) border-b border-border-subtle`, 왼쪽 `ABreadcrumb`, 오른쪽 알림 버튼)와 본문
4. 본문: `flex flex-col gap-8 px-(--layout-margin) py-8`. 화면 예시(목록, 상세, 입력 폼, 대시보드)의 내용이 들어간다

## 규칙
- 실제 앱의 가장 바깥 요소에는 `min-w-(--bp-min)`(1280px)을 준다. 이보다 좁은 화면은 가로 스크롤로 둔다. 화면 예시 코드는 문서 상자 안에 그려지므로 이 값이 없다.
- 사이드바는 `ASideNav` 로 그린다. 토큰으로 직접 만들지 않는다. 면, 현재 위치 표시, 하위 메뉴, 배지 모양은 컴포넌트가 정한다.
- 사이드바 위아래를 비워 두지 않는다. 머리(`title`, `subtitle`, `icon`)와 계정 줄(`user`, `userMenu`)을 채운다.
- 건수는 `count`, 마감처럼 놓치면 안 되는 표시는 `badge` 로 메뉴 하나에 하나만 둔다.
- 포커스 링은 기본 `focus-visible:outline-focus-ring` 이다.
- 현재 위치는 라우트에서 계산한다. 클릭할 때만 바꾸면 새로 고침 뒤 표시가 어긋난다.
- 계정은 `ASideNav` 의 계정 줄에 둔다. 위쪽 막대에는 경로와 알림만 둔다.
- 아이콘만 있는 버튼에는 `aria-label` 을 준다.
- 본문에 들어가는 화면 예시의 바깥 여백(`px-(--layout-margin) py-8`)은 레이아웃 본문이 이미 주므로 겹치지 않게 뺀다.
- 알림은 `APopover`(`align="end"`, `placement="bottom"`)로 연다. 트리거 `AButton` 에 `aria-haspopup="dialog"`, `aria-expanded` 를 주고, 패널은 `role="dialog"` 와 `aria-label` 을 준다.
- 읽지 않은 알림이 있으면 종 위에 `bg-status-danger-solid` 점을 찍는다. 점은 `aria-hidden` 으로 두고 개수는 버튼 이름("알림, 읽지 않은 알림 2개")으로 읽어 준다.
- 패널 안의 목록은 `ANotificationList` 로 그린다. 항목은 `who` + `text`(누가 무엇을 했는지), `target`(대상 과제), `meta`(과제 번호 · 상태)로 채우고 `group` 은 오늘, 이번 주, 이전이다. 목록을 직접 조립하지 않는다.

## 흔한 실수
- 사이드바를 `aside` 와 링크로 직접 짠다 → `ASideNav` 다.
- 위쪽 막대 높이를 `h-16` 이 아닌 값으로 둔다 → ASideNav 머리와 선이 어긋난다.
- 계정 메뉴를 위쪽 막대와 사이드바 아래 두 곳에 둔다 → 사이드바 아래 한 곳이다.
- 종 위 빨간 점에 개수를 숫자로만 넣고 버튼 이름에 개수를 빠뜨린다.
