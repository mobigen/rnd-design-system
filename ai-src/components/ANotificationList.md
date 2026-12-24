category: 알림과 상태
related: APopover, AToast, AAlert, AAvatar

## 쓰는 경우
- 위쪽 막대의 종 버튼을 누르면 여는 알림 목록
- 알림 전체 페이지에서 받은 알림을 날짜별로 보여 주는 경우

## 쓰지 않는 경우
- 방금 한 동작의 결과를 잠깐 알리는 경우 → AToast
- 페이지 안에 계속 보여 줄 상태 안내 → AAlert
- 활동 기록을 표로 검색, 정렬하는 경우 → ADataTable

## 규칙
- 종 버튼과 `APopover`(`align="end"`, `placement="bottom"`, `:panel-width="440"`)는 호출부가 둔다. `#content` 안에 `role="dialog"` `aria-label="알림"` 과 `flex flex-col w-110 h-120 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-hidden` 를 준 틀을 두고 그 안에 ANotificationList 를 넣는다.
- 종 버튼 이름은 읽지 않은 개수를 담는다("알림, 읽지 않은 알림 2개"). 종 위 빨간 점(`bg-status-danger-solid`)은 `aria-hidden` 이다.
- 항목은 `who`(사람 또는 출처) + `text`(무엇을 했는지 한 문장), `target`(대상 과제), `meta`(번호 · 상태) 순으로 채운다. 대상 종류에 맞는 Lucide 아이콘을 `icon` 에 준다.
- `group` 은 오늘, 이번 주, 이전 중 하나로 준다. 다른 묶음을 쓰면 `groupOrder` 를 함께 넘긴다.
- `@select` 에서 그 알림의 `unread` 를 false 로 바꾸고 팝오버를 닫은 뒤 대상 화면으로 이동한다. `@read-all` 에서 모든 알림의 `unread` 를 false 로 바꾼다.
- 알림 종류가 둘 이상이면 `tabs` 를 준다(나에게 온 알림, 관찰 중인 과제). 하나뿐이면 주지 않는다.

- 목록을 APopover 안에 직접 조립하지 않는다.
- 틀에 높이(`h-120`)를 꼭 준다. 없으면 알림이 많을 때 팝오버가 화면 밖으로 길어진다.
- `select` 에서 읽음 처리를 빠뜨리지 않는다. 빠뜨리면 파란 점과 종의 빨간 점이 남는다.
