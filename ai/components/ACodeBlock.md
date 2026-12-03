<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ACodeBlock

Code Block은 코드, 설정값, API 요청 예시처럼 글자 그대로 보여 줘야 하는 내용을 고정폭 글꼴로 표시하는 상자입니다. 주로 API 안내, 연동 설정, 쿼리 예시처럼 사용자가 그대로 복사해 쓰는 내용에 사용됩니다. 오른쪽 위 복사 버튼을 누르면 전체 내용이 클립보드에 복사됩니다.

- 분류: 데이터 보여 주기
- 관련: [ATextarea](ATextarea.md)

## 쓰는 경우

- API 요청과 응답 예시, 연동 설정값, 쿼리 예시처럼 그대로 복사해 쓰는 내용
- 설정 파일이나 로그를 읽기 전용으로 보여 주는 경우(`maxHeight`)

## 쓰지 않는 경우

- 사용자가 내용을 고쳐 써야 하는 경우 → ATextarea
- 문장 안의 짧은 코드나 값 → `<code>` 인라인 요소

## 규칙

- 내용은 `code` prop 에 문자열로 넘긴다. 슬롯이 없으므로 태그 사이에 넣은 코드는 보이지 않는다.
- 객체를 보여 줄 때는 `JSON.stringify(value, null, 2)` 로 바꿔 넘긴다.
- 템플릿 문자열의 들여쓰기와 앞쪽 빈 줄이 그대로 보인다. 첫 줄부터 왼쪽에 붙여 쓴다.
- `title`(내용 이름, 예: "요청 본문")이나 `language` 중 하나는 준다. 둘 다 없으면 머리줄이 비고 코드 영역의 접근성 이름도 없다.
- 길어질 수 있는 내용에는 `maxHeight` 에 CSS 높이 값을 줘 세로로 스크롤하게 한다.
- 복사 버튼과 복사 완료 표시가 들어 있다. 복사 후 AToast 를 따로 띄우지 않는다.

## 타입

```ts
interface ACodeBlockProps {
  code?: string
  /** 머리줄에 보이는 언어 이름 (예: json, sql) */
  language?: string
  /** 머리줄 제목. 없으면 language 를 보인다 */
  title?: string
  lineNumbers?: boolean
  copyable?: boolean
  /** CSS 높이 값. 넘치면 세로로 스크롤한다 */
  maxHeight?: string
  copyLabel?: string
  copiedLabel?: string
}

interface ACodeBlockEmits {
  copy: (code: string) => void
}
```

## 예시

```vue
<script setup>
import { ACodeBlock } from '@mobigen/rnd-design-system'

const code = `{
  "dataset": "air-quality",
  "format": "csv"
}`
</script>

<template>
  <ACodeBlock :code="code" language="json" title="요청 본문" line-numbers />
</template>
```

## 참고

- 문법 강조(구문별 색)는 넣지 않는다. `language`는 머리줄에 표시만 한다.
- 긴 줄은 접지 않고 가로로 스크롤한다.
- 비밀번호, 인증키 같은 민감한 값은 예시 코드에 넣지 않는다.
