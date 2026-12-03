category: 이동과 전환
related: AButton, ALineTabs, AProgress

## 쓰는 경우
- 데이터 등록, 신청서 작성, 초기 설정처럼 순서대로 입력하는 여러 단계 화면의 위쪽
- 긴 작업에서 지난 단계, 현재 단계, 남은 단계를 함께 보여 줘야 하는 경우

## 쓰지 않는 경우
- 순서 없이 정보를 나눠 보기 → ALineTabs
- 단계 없이 진행률만 알리는 경우 → AProgress
- 한 화면에 다 들어가는 짧은 폼 → 단계를 나누지 않는다

## 규칙
- 현재 단계는 `v-model:current` 로 묶는다. `v-model` 이 아니다.
- `steps` 는 `{ label, description, error }` 객체 배열이다. `label` 은 필수다.
- Stepper 는 표시만 한다. 단계별 본문과 이전, 다음 AButton 은 호출부가 그리고, 버튼에서 `current` 를 바꾼다.
- 다음 단계로 넘어가기 전에 현재 단계의 입력을 검증한다. 문제가 남은 단계는 해당 항목에 `error: true` 를 준다.
- 지난 단계로 돌아가게 하려면 `clickable` 을 켠다. 아직 진행하지 않은 단계로는 이동할 수 없으므로 건너뛰기를 만들지 않는다.
- 단계가 많거나 설명이 길면 `orientation="vertical"` 로 왼쪽에 세운다.
- 한 화면에 Stepper 가 둘 이상이면 각각 다른 `ariaLabel` 을 준다.
