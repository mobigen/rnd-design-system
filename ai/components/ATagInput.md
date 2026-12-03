<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ATagInput

Tag Input은 키워드나 이메일처럼 여러 개의 짧은 값을 하나씩 태그로 입력하는 입력칸입니다. 주로 검색 키워드, 데이터 태그, 수신자 목록처럼 개수가 정해지지 않은 값을 받을 때 사용됩니다. Enter나 쉼표를 누르면 입력한 글자가 태그로 바뀌고, 여러 줄을 붙여 넣으면 한 번에 여러 태그가 만들어집니다.

- 분류: 값 입력
- 관련: [ASelect](ASelect.md), [AInput](AInput.md), [ATextarea](ATextarea.md)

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

## 타입

```ts
interface ATagInputProps {
  modelValue?: string[]
  /** 0 이면 제한하지 않는다. 다 차면 입력칸이 읽기 전용으로 바뀐다 */
  maxTags?: number
  /** 입력하면 태그로 끊는 글자. Enter 는 항상 끊는다 */
  separators?: string[]
  /** 참이면 같은 태그를 여러 번 넣을 수 있다 */
  allowDuplicates?: boolean
  label?: string
  ariaLabel?: string
  id?: string
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  removeLabel?: string
  /** maxTags 만큼 차서 더 넣을 수 없을 때 보조기기에 알리는 글 */
  maxReachedLabel?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

interface ATagInputEmits {
  'update:modelValue': (value: string[]) => void
}

interface ATagInputExposed {
  focus: () => void
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ATagInput } from '@mobigen/rnd-design-system'

const keywords = ref(['대기질', '미세먼지'])
</script>

<template>
  <ATagInput v-model="keywords" label="키워드" placeholder="입력 후 Enter" :max-tags="5" />
</template>
```

## 참고

- 입력칸이 비어 있을 때 Backspace를 누르면 마지막 태그가 지워진다.
- 같은 태그는 한 번만 들어간다. 중복을 허용하려면 `allowDuplicates`를 켠다.
- `maxTags`를 넘는 태그는 추가되지 않는다. 도움말 자리에 현재 개수가 함께 표시된다.
- `maxTags`만큼 차면 입력칸이 읽기 전용이 되고, 보조기기에 `maxReachedLabel`을 알린다. 포커스는 남아 있어 Backspace로 마지막 태그를 지울 수 있다.
