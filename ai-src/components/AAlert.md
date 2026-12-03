category: 알림과 상태
related: AToast, AAlertDialog, AEmptyState, ABadge

## 쓰는 경우
- 페이지나 폼 위의 정해진 자리에 남겨 두는 안내, 경고 (권한 없음, 점검 예정)
- 목록 불러오기 실패처럼 페이지 안에서 계속 보여야 하는 오류(`variant="danger"`)
- 폼 제출이 실패했을 때 폼 위에 보이는 전체 오류

## 쓰지 않는 경우
- 방금 한 동작의 결과를 잠깐 알리는 경우 → AToast
- 실행 전에 확인을 받아야 하는 경우 → AAlertDialog
- 입력 하나의 오류 → 해당 입력의 `error` prop
- 데이터가 없거나 검색 결과가 없는 경우 → AEmptyState

## 규칙
- `variant` 는 의미대로 고른다: 안내 `info`, 완료 `success`, 주의 `warning`, 실패 `danger`. `warning`, `danger` 는 `role="alert"` 로 그려져 나타나는 즉시 화면 읽기 도구가 읽으므로 실제 주의와 실패에만 쓴다.
- `title` 에는 무슨 일이 일어났는지, `description` 에는 원인과 해결 방법을 쓴다.
- 기본 슬롯은 버튼 줄이다. "다시 시도" 같은 `AButton` 만 넣고 설명 글은 `description` 으로 넘긴다.
- `closable` 을 켜면 `@close` 에서 상태 값을 바꿔 `v-if` 로 지운다. 닫아도 다시 보여야 하는 오류에는 `closable` 을 켜지 않는다.
- `bg-status-*-bg` 로 알림 상자를 직접 만들지 않는다.
