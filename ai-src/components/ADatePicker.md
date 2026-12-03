category: 값 입력
related: ACalendar, AInput, ASegmentedControl

## 쓰는 경우
- 등록일, 마감일처럼 폼에서 날짜 하나를 받는 경우
- 조회 기간처럼 시작일과 종료일을 함께 받는 경우(`range`)

## 쓰지 않는 경우
- 달력을 화면에 펼쳐 둔 채 고르는 경우 → ACalendar
- 오늘, 최근 7일처럼 정해진 기간만 고르는 경우 → ASegmentedControl
- 날짜가 아닌 연도나 월만 받는 경우 → ASelect

## 규칙
- 값은 `Date` 객체다. 문자열(`'2026-11-27'`)을 넘기지 않는다. 서버 값은 받은 뒤 `Date` 로 바꾸고, 초기값이 없으면 `null` 이다.
- 기간은 `v-model:start` 와 `v-model:end` 로 받는다. `range` 일 때 `v-model` 은 쓰지 않는다.
- 고른 날짜는 그날 0시(브라우저 시간대)다. 서버로 보낼 때 `toISOString()` 을 쓰면 날짜가 하루 당겨질 수 있으므로 연, 월, 일로 직접 문자열을 만든다.
- `format` 은 화면 표시만 바꾼다. 전달되는 값은 그대로 `Date` 다.
- `min`, `max` 도 `Date` 로 넘긴다. 범위 밖 날짜는 고를 수 없다.
- `label` 을 준다. 툴바처럼 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다. `AFormField` 로 감싸지 않는다.
- 같은 폼의 다른 입력과 `size` 를 맞춘다. 기본값은 `xl` 이다.
