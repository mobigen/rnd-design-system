category: 값 입력
related: ASelect, AInput, ATextarea

## 쓰는 경우
- 검색 키워드, 데이터 태그처럼 개수가 정해지지 않은 짧은 값을 여러 개 받는 경우
- 수신자 이메일처럼 값마다 따로 지우고 고칠 수 있어야 하는 목록

## 쓰지 않는 경우
- 정해진 선택지 가운데 여러 개를 고르는 경우 → ASelect `multiple`
- 값 하나만 입력하는 경우 → AInput
- 긴 글이나 문장 → ATextarea

## 규칙
- `v-model` 값은 문자열 배열이다. 빈 값은 `[]` 로 시작한다.
- `label` 을 준다. 화면에 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다.
- 오류와 도움말은 `error`, `hint` 로 넘긴다. AFormField 로 감싸지 않는다.
- 값의 형식(이메일 등)은 검사하지 않는다. 호출부가 `update:modelValue` 에서 검사하고, 맞지 않으면 걸러 내거나 `error` 로 알린다.
- 끊는 글자는 `separators` 로 바꾼다. 기본은 `[',']` 이고 Enter 는 항상 끊는다. 앞뒤 공백은 지워진다.
- 입력칸을 벗어나면 입력 중이던 글자도 태그로 들어간다.
- 기본 `size` 는 `xl` 이다. 같은 폼의 다른 입력과 `size` 를 맞춘다.
- `placeholder` 는 태그가 하나도 없을 때만 보인다. 입력 방법을 적는다("입력 후 Enter").
