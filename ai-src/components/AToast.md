category: 알림과 상태
related: AAlert, AAlertDialog, AButton

## 쓰는 경우
- 저장 완료, 업로드 실패처럼 방금 한 동작의 결과를 잠깐 알리는 경우
- 삭제 직후 실행 취소처럼 짧은 후속 동작을 함께 제안하는 경우

## 쓰지 않는 경우
- 페이지 안 정해진 자리에 계속 남아야 하는 안내, 경고, 실패 → AAlert
- 실행 전에 확인을 받아야 하는 경우 → AAlertDialog
- 입력값 오류 → 해당 입력의 `error` prop
- 사용자가 반드시 읽고 조치해야 하는 실패 → AAlert `variant="danger"`

## 규칙
- AToast 는 모양만 그린다. 화면 고정 위치, 자동 사라짐, 여러 개 쌓기는 호출부가 만든다.
- 호출부는 토스트 목록을 배열로 들고, `Teleport to="body"` 안의 고정 위치 컨테이너(`fixed`, `z-(--z-modal)`)에 `v-for` 로 그린다. 자동 사라짐은 타이머로 배열에서 지운다.
- `title` 은 필수다. 결과를 한 문장으로 쓰고("데이터셋을 저장했습니다"), 덧붙일 내용만 `description` 에 쓴다.
- 결과 상태는 `variant` 로 나타낸다(`success`, `danger` 등). `warning`, `danger` 는 보조기기에 바로 읽히므로 실제 경고와 실패에만 쓴다.
- `closable` 은 닫기 버튼과 `close` 이벤트만 준다. `close` 를 받아 호출부 배열에서 지운다.
- 후속 동작은 `actionLabel` 과 `action` 이벤트로 하나만 둔다. 버튼을 여러 개 넣지 않는다.
- 토스트를 앱 전역에서 띄우려면 목록과 추가, 삭제 함수를 composable 하나로 모아 둔다.
