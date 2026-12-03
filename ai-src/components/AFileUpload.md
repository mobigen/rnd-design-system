category: 값 입력
related: AProgress, AAlert, AFormField

## 쓰는 경우
- 데이터 파일 등록, 첨부파일 제출처럼 사용자의 파일을 받는 폼
- 여러 파일을 한 번에 올리고 파일별 진행률과 오류를 보여 줘야 하는 경우(`multiple`)

## 쓰지 않는 경우
- 파일 경로나 URL 을 글자로 받는 경우 → AInput
- 이미 올라간 파일 목록을 보여 주고 관리하는 경우 → ADataTable

## 규칙
- `v-model` 은 `File[]` 이다. 파일 하나만 받아도 배열이고, 빈 값은 `[]` 로 시작한다.
- 컴포넌트는 서버로 보내지 않는다. 호출부가 `File` 을 보내고 진행률을 `progress` 에 `{ [file.name]: 0~100 }` 으로, 실패 문구를 `errors` 에 `{ [file.name]: '...' }` 로 넘긴다.
- `reject` 를 받아 거절 이유(`type`, `size`, `count`, `duplicate`)별 문구를 `error` 로 보여 준다. 받지 않으면 파일이 말없이 빠진다.
- 허용 조건을 `accept`, `maxSize`(바이트), `maxFiles` 에 주고, 같은 조건을 `description` 에 글로 적는다(예: "CSV, XLSX 파일 · 최대 10MB").
- `label` 을 준다. 화면에 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다. 둘 다 없으면 버튼 이름이 "파일 선택" 뿐이다. `AFormField` 로 감싸지 않는다.
- `required` 는 필수 표시만 한다. 파일이 없을 때의 검증과 `error` 문구는 호출부가 처리한다.
