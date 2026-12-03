category: 값 입력
related: AInput, ATagInput, AFormField

## 쓰는 경우
- 메모, 설명, 문의 내용처럼 여러 줄로 길어질 수 있는 글
- 글자 수 제한이 있고 남은 분량을 보여 줘야 하는 글

## 쓰지 않는 경우
- 한 줄로 끝나는 값(이름, 제목, 이메일) → AInput
- 짧은 값 여러 개(키워드, 수신자) → ATagInput
- 코드, 설정값을 보여 주기만 하는 경우 → ACodeBlock

## 규칙
- `label` 을 준다. 화면에 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다.
- 오류와 도움말은 `error`, `hint` 로 넘긴다. AFormField 로 감싸지 않는다.
- `v-model` 값은 문자열이다. 빈 값은 `''` 로 시작한다. `null` 을 넘기지 않는다.
- 글자 수 제한은 HTML 속성 `maxlength` 로 준다(`maxlength="500"`). 주면 오른쪽 아래에 글자 수가 함께 표시된다. `maxLength` prop 은 없다.
- 높이는 `rows` 로 정한다. 높이를 class 로 임의 지정하지 않는다.
- `name`, `maxlength`, `readonly` 같은 속성은 안쪽 `<textarea>` 에 붙고, `class`, `style` 은 바깥 묶음에 붙는다.
- `size` prop 이 없다. 다른 입력과 높이를 맞추려 하지 않는다.
