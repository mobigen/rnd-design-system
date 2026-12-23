category: 겹쳐 띄우기
related: AAlertDialog, ASheet, APopover, AButton

## 쓰는 경우
- 이름 바꾸기, 짧은 설정처럼 입력 항목이 몇 개 안 되는 작업을 현재 화면에서 처리하는 경우
- 작업을 이어가기 전에 내용을 확인받거나 한 가지를 고르게 하는 경우

## 쓰지 않는 경우
- 삭제처럼 되돌릴 수 없는 동작의 확인 → AAlertDialog
- 목록을 보면서 상세를 확인하거나 입력 항목이 많은 편집 → ASheet
- 버튼 옆의 작은 설정, 필터 조건 → APopover
- 방금 한 동작의 결과 알림 → AToast

## 규칙
- `v-model` 로 연결한다. `:model-value` 만 주면 Escape, 배경 클릭, 닫기 버튼이 창을 닫지 못한다.
- `title` 을 준다. 제목을 보이지 않을 때만 `ariaLabel` 을 쓴다.
- 버튼은 `footer` 슬롯에 둔다. 왼쪽에 `secondary` 취소(슬롯의 `close` 호출), 오른쪽 끝에 `primary` 실행 버튼 하나다.
- 실행 버튼은 처리가 끝난 뒤 호출부가 `v-model` 값을 `false` 로 바꿔 닫는다. 처리 중에는 버튼에 `loading` 을 켠다.
- `footer` 는 본문 슬롯 밖에 그려진다. 본문을 `<form>` 으로 감싸도 실행 버튼은 그 폼에 속하지 않는다. 버튼 `@click` 에서 검증하고 제출한다.
- 입력 중인 내용이 실수로 사라지면 안 되는 경우에는 `:closable="false"` 로 배경 클릭과 Escape 닫기를 막는다.
- 기본 너비가 좁다. 입력 폼을 넣을 때는 `width` 를 CSS 값으로 넘긴다.
