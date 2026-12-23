title: 입력 폼
summary: 여러 항목을 섹션으로 나눠 입력하고 검사한 뒤 저장하는 화면

## 쓰는 경우
- 새 데이터 등록, 기존 데이터 수정, 신청서, 설정 변경
- 항목이 5개를 넘어 묶음으로 나눌 필요가 있는 폼

## 화면 구성
1. 바깥: `flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface`
2. 페이지 헤더: `ABreadcrumb`, 제목 `h1 text-3xl font-bold`, 무엇을 입력하는지와 필수 항목 안내 한 줄
3. 폼: `<form novalidate @submit.prevent>`. 맨 위에 오류 요약 `AAlert variant="danger"`
4. 섹션: `section flex gap-10 py-8 border-t border-border-subtle`. 왼쪽 `w-64` 칸에 소제목 `h2 text-lg font-semibold` 과 설명, 오른쪽 칸에 입력(`flex-1 max-w-(--content-max-width-form)`, 입력 사이 `gap-5`)
5. 버튼: 맨 아래 `border-t` 위 오른쪽에 취소(`secondary`)와 저장(`primary`, `type="submit"`, `loading`)

## 규칙
- 섹션을 `ACard` 로 감싸지 않는다. 왼쪽 소제목 칸과 가는 선으로 나눈다.
- 섹션 설명에는 그 묶음을 어떻게 채우는지 쓴다("협약서에 적힌 과제명을 그대로 씁니다").
- `AInput`, `ASelect`, `ATextarea`, `ADatePicker`, `ANumberInput` 은 `label`, `hint`, `error`, `required` 를 직접 받는다. `AFormField` 로 감싸지 않는다.
- 라디오, 체크박스 묶음만 `AFormField` 로 감싸고, 슬롯의 `labelId` 를 `aria-labelledby` 로, `describedBy` 를 `aria-describedby` 로 넘긴다.
- 빈 값은 컴포넌트에 맞춘다: 글자 `''`, 날짜 `null`, 숫자 `null`, 여러 선택 `[]`.
- 기간은 `ADatePicker range` 와 `v-model:start`, `v-model:end` 로 받는다.
- 금액, 수량은 `ANumberInput` 에 `unit`, `align="right"`, `min` 을 준다.
- 검사는 제출할 때 한 번에 한다. 오류 문구는 원인과 해결 방법을 쓴다("과제명을 입력해 주세요.").
- 저장 버튼 문구는 하는 일로 쓴다("등록", "변경 저장"). 결과 알림도 같은 말을 쓴다("과제를 등록했습니다").

## 흔한 실수
- 입력 아래에 빨간 글자를 직접 그린다 → `error` prop 을 쓴다.
- 날짜를 문자열로 다룬다 → `Date` 객체다. 서버로 보낼 때 연, 월, 일로 직접 문자열을 만든다.
- 저장 버튼에 `type="submit"` 을 빠뜨린다 → `AButton` 의 기본 `type` 은 `button` 이다.
- 입력 칸을 화면 폭 전체로 늘린다.
