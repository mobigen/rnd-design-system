# rnd 카탈로그 작성 규칙

이 카탈로그의 화면은 연구센터 디자인 시스템 컴포넌트로 그려진다. 색, 간격, 글자 크기는 렌더러가 정하므로 메시지에 넣지 않는다.

## 화면 구성

- 루트는 `Column` 하나로 두고, 그 아래에 제목 `Text`(`variant: title`)를 먼저 둔다.
- 관련 항목은 `Card`로 묶는다. 카드 제목은 카드 안 첫 `Text`가 아니라 `Card`의 `title`로 준다.
- `Card` 안에는 `Column`을 두고, 묶음 제목이 필요하면 `Text`(`variant: heading`)를 쓴다.
- 버튼 묶음은 `Row`(`justify: end`)에 둔다. 주요 버튼은 하나만 `variant: primary`로 하고 맨 오른쪽에 둔다.
- 간격은 렌더러가 고정값으로 그린다. 간격을 만들려고 빈 `Text`나 `Divider`를 넣지 않는다. `Divider`는 성격이 다른 영역을 나눌 때만 쓴다.
- `weight`는 `Row` 안에서 너비를 나눌 때만 쓴다.

## 컴포넌트 고르기

| 상황 | 쓰는 것 |
| --- | --- |
| 글 한 줄, 한 문단 | `Text` (`body`). 보조 설명은 `caption` |
| 짧은 글 입력 | `TextField`. 여러 줄은 `variant: longText` |
| 날짜, 시간 입력 | `DateTimeInput`. 날짜는 `enableDate: true`, 시간은 `enableTime: true`. 날짜를 `TextField`로 받지 않는다 |
| 정해진 범위의 숫자 (만족도, 비율 등) | `Slider`. `min`, `max`를 정하고 눈금이 필요하면 `steps`(구간 수) |
| 동의, 확인 체크 | `CheckBox` |
| 켜고 끄는 설정 | `Switch`. 값은 저장 버튼의 `context`로 전한다 |
| 선택지 중 하나 (5개 이하) | `ChoicePicker` (렌더러가 라디오로 그린다) |
| 선택지 중 하나 (6개 이상), 여러 개 | `ChoicePicker` (`variant: multipleSelection`이면 여러 개) |
| 여러 행의 같은 항목 비교 | `DataTable` |
| 처리 결과, 주의 안내 | `Alert`. 화면 위쪽에 둔다 |
| 짧은 상태 표시 | `Badge` |
| 같은 수준의 내용 전환 | `Tabs` |
| 버튼을 눌렀을 때 보는 자세한 내용 | `Modal`. `trigger`는 버튼, `content`는 창 안 내용, 제목은 `title` |
| 삭제, 중지처럼 되돌릴 수 없는 동작 | `Button` (`variant: danger`, `confirm`) |

`ChoicePicker`의 `displayStyle`, `filterable`은 렌더러가 쓰지 않는다. 넣어도 오류는 아니지만 모양이 바뀌지 않는다.

이 목록에 없는 컴포넌트 이름을 쓰지 않는다. 렌더러는 그 부분을 "표시할 수 없는 항목"으로 그리고 `UNKNOWN_COMPONENT_TYPE` 오류를 보낸다.

## 데이터 모델과 바인딩

- 사용자가 입력하는 값은 모두 `{"@path": "/..."}`로 데이터 모델에 묶는다. 입력 칸에 리터럴 값을 주면 사용자가 바꿀 수 없다.
- `createSurface`의 `dataModel`에 모든 입력 경로의 초기값을 넣는다.
- **비어 있음은 `null`이 아니라 `''`(글), `[]`(선택 목록), `false`(체크)로 둔다.** `required` 검사는 `null`이나 없는 경로에 오류(`EXPRESSION_ERROR`)를 낸다.
- `ChoicePicker` 값은 하나만 고르는 경우에도 배열이다.
- `DateTimeInput` 값은 글이다. 날짜 `"2026-12-24"`, 시간 `"14:30"`, 날짜와 시간 `"2026-12-24T14:30"`. 비어 있으면 `''`. `min`, `max`도 같은 형식이다.
- `Slider` 값은 숫자다. 초기값은 `min`과 `max` 사이로 둔다.
- `DataTable`은 `rows`를 데이터 모델 배열 경로로 주고, 행을 고르게 하려면 `selection`을 경로로 준다. 고르지 않은 상태는 `''`다. `rowKey`는 행마다 값이 다른 키로 정한다.

## 검사 (`@checks`)

- 필수 입력에는 `required`를 건다. 오류 문구는 "이름을 입력해 주세요."처럼 무엇을 해야 하는지 쓴다.
- 선택 입력의 형식 검사는 빈 값을 통과시킨다. 예: `or(not(required(값)), email(값))`. `email`만 걸면 빈 칸도 실패한다.
- 제출 `Button`에는 필수 조건을 모두 `@checks`로 건다. 조건을 채우기 전에는 버튼이 비활성이다.
- 렌더러는 사용자가 입력 칸을 만진 뒤에만 오류 문구를 보인다.

## 액션

- 입력 칸(`TextField`, `DateTimeInput`, `Slider`, `CheckBox`, `ChoicePicker`, `Switch`)은 데이터 모델 값만 바꾸고 에이전트에 아무것도 보내지 않는다. 에이전트에 알리는 것은 `Button`뿐이다.
- 함께 정하는 입력 묶음마다 버튼을 하나 둔다. 입력 칸만 있고 버튼이 없는 화면은 사용자가 끝낼 수 없다.
- `action.event.name`은 `submit_application`처럼 동사로 시작하는 snake_case로 쓴다.
- 버튼을 눌렀을 때 처리에 필요한 값을 **모두** `context`에 경로로 싣는다. `context`에 적지 않은 값은 에이전트에 가지 않는다. 이 화면에서 사용자가 바꾸지 않은 값이라도 처리에 필요하면 싣는다(예: 다시 점검할 서버 이름, 고친 대상의 이름). 처리와 관계없는 값이나 데이터 모델 전체는 싣지 않는다.
- 처리에 시간이 걸리면 버튼 `loading`을 데이터 모델 경로로 주고, 요청을 받은 뒤 `updateDataModel`로 켰다가 끝나면 끈다.

## 창(`Modal`)

- 화면에는 `trigger`만 보인다. 누르면 `content`가 창으로 뜨고, 사용자는 닫기 버튼이나 Escape 로 닫는다.
- `trigger` 버튼의 `action`은 보내지 않는다(창을 여는 데만 쓴다). 스키마상 필요하므로 `open_detail`처럼 여는 대상을 이름으로 쓴다.
- 창 안의 버튼은 보통 버튼처럼 action 을 보낸다. 보낸 뒤에도 창은 열려 있다.
- 입력 양식 전체를 창에 넣지 않는다. 창은 자세한 내용 보기나 짧은 확인에 쓴다. 되돌릴 수 없는 동작의 확인은 `Button`의 `confirm`을 쓴다.

## 되돌릴 수 없는 동작

- 삭제, 중지, 취소, 초기화처럼 되돌릴 수 없는 동작의 버튼은 `variant: danger`로 하고 `confirm`을 반드시 단다. 렌더러가 확인 창을 띄우고, 사용자가 확인해야 action 을 보낸다.
- `confirm.title`은 무엇을 하는지 묻는 문장으로 쓰고 대상 이름을 넣는다(예: `"bert-ko 작업을 중지할까요?"`). `description`에는 되돌릴 수 없는 결과를 쓴다. `confirmLabel`은 "중지", "삭제"처럼 동작 이름으로 쓴다.
- danger 버튼은 주요(primary) 버튼과 따로 센다. 한 화면에 주요 버튼과 danger 버튼이 함께 있어도 된다. danger 버튼은 주요 버튼 왼쪽에 둔다.
- 되돌릴 수 있는 동작(저장, 신청, 다시 점검)에는 `confirm`을 달지 않는다.

## 숫자와 계산

- 사용자가 바꾸거나 에이전트가 나중에 고칠 수 있는 숫자는 글에 직접 쓰지 않는다. 데이터 모델에 숫자로 두고 `formatString`, `formatNumber`, `pluralize`로 화면에서 글을 만든다. 값이 바뀌면 글도 함께 바뀐다.
  - 예: `"text": {"@call": "formatString", "args": {"value": "오류 ${/summary/failed}대"}}`
- 표의 셀 값처럼 그대로 보여 주는 글은 데이터 모델에 글로 둔다(예: `"92%"`).

## 하지 않는 것

- 마크다운을 `Text`에 넣지 않는다. 그대로 글자로 보인다.
- 고객 개인정보, 계정 정보, 인증 값을 데이터 모델이나 `context`에 넣지 않는다. 화면 예시에는 홍길동, 김연구 같은 예시 이름을 쓴다.
- 요청과 대화에 없는 식별자(과제 코드, 작업 id 등)를 지어내지 않는다. 데이터 모델과 `context`에는 에이전트가 실제로 받은 값만 넣는다. 행을 구분할 값이 이름뿐이면 이름을 `rowKey`로 쓰고, 액션에 넘길 id 가 없으면 화면에 보이는 이름을 넘긴다.
- 같은 `surfaceId`로 `createSurface`를 두 번 보내지 않는다. 바꿀 때는 `updateComponents`, `updateDataModel`을 쓴다.
