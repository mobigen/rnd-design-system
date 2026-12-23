category: 알림과 상태
related: AFilterChip, ATagInput, ADataTable, AAlert

## 쓰는 경우
- 표의 상태 열, 목록 항목의 상태(완료, 실패, 대기)
- 항목의 유형, 분야 같은 분류 표시
- 카드나 제목 옆의 짧은 표시("신규", "베타")

## 쓰지 않는 경우
- 눌러서 목록을 거르는 조건 → AFilterChip
- 사용자가 입력하고 지우는 값 → ATagInput
- 문장으로 된 안내나 경고 → AAlert
- 진행률 → AProgress

## 규칙
- 상태는 `success`, `danger`, `warning`, `info` 로, 분류는 `neutral`, `primary`, `blue` 같은 분류 tone 으로 표시한다. 분류에 상태 색을 쓰지 않는다.
- 같은 값은 화면 전체에서 같은 tone 이어야 한다. 값과 tone 을 잇는 객체를 한 곳에 두고 함께 쓴다.
- `tone` 을 생략하면 `default`(옅은 주 색 면)다. 상태를 나타내는 배지는 `success`, `warning`, `danger`, `info` 를 명시한다.
- 글자는 한두 단어로 쓴다. 클릭 이벤트를 붙여 버튼처럼 쓰지 않는다.
- `rounded-full` 과 색 클래스로 배지를 직접 만들지 않는다.
