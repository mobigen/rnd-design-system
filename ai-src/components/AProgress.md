category: 알림과 상태
related: ASpinner, ASkeleton, AFileUpload

## 쓰는 경우
- 파일 업로드, 데이터 처리, 내보내기처럼 진행률을 알 수 있는 작업
- 시간이 오래 걸리지만 끝을 모르는 작업을 막대 자리에서 보여 주는 경우(`indeterminate`)
- 저장 공간 사용량처럼 한도 대비 비율을 상태 색으로 알리는 경우(`tone`)

## 쓰지 않는 경우
- 짧은 처리, 버튼 안의 처리 중 표시 → ASpinner 또는 AButton `loading`
- 화면 구성이 정해진 데이터를 불러오는 중 → ASkeleton
- 사용자가 값을 바꾸는 비율 → ASlider

## 규칙
- `ariaLabel` 을 준다("업로드 진행률"). 화면에 보이는 제목이 있어도 막대에는 따로 준다.
- `value` 는 0 ~ `max` 사이의 숫자다. 기본 `max` 는 100 이므로 개수로 줄 때는 `max` 에 전체 개수를 준다.
- 막대는 숫자를 보여 주지 않는다. 퍼센트나 "3 / 10개" 는 막대 위나 옆에 `text-sm text-text-secondary` 로 직접 쓴다.
- 기본 `tone` 은 `primary` 다. 상태를 알릴 때만 `success`, `warning`, `danger`, `info` 를 쓴다.
- 실패하면 막대를 `danger` 로만 바꾸지 말고 원인 문구를 AAlert 나 AToast 로 함께 알린다.
- 막대는 부모 폭을 꽉 채운다. 폭은 부모 요소로 정한다.
