<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AInput

Input은 글자를 한 줄로 입력받는 입력칸입니다.

- 분류: 값 입력
- 관련: [ATextarea](ATextarea.md), [ANumberInput](ANumberInput.md), [ATagInput](ATagInput.md), [ASelect](ASelect.md)

## 쓰는 경우

- 이름, 이메일, 제목처럼 한 줄 글자를 받는 폼 항목
- 목록이나 표 위의 검색어 입력(`search`)

## 쓰지 않는 경우

- 여러 줄 글자 → ATextarea
- 숫자, 범위가 정해진 수치 → ANumberInput
- 키워드, 수신자처럼 짧은 값 여러 개 → ATagInput
- 날짜 → ADatePicker

## 규칙

- `label` 을 준다. 툴바 검색처럼 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다. `placeholder` 는 이름을 대신하지 않는다.
- 오류와 도움말은 `error`, `hint` 로 넘긴다. `AFormField` 로 감싸지 않는다.
- `name`, `autocomplete`, `maxlength`, `inputmode` 같은 속성은 그대로 주면 `<input>` 에 붙는다.
- 검색 입력은 `search` 와 `clearable` 을 함께 켜고, `clear` 이벤트에서 결과를 처음 상태로 되돌린다.
- 페이지나 패널 위쪽에 홀로 놓이는 검색창은 `variant="filled"` 로 둔다. 폼 안의 입력, 필터 칩이나 버튼과 한 줄에 놓인 검색은 `outline`(기본) 그대로 둔다.
- 같은 폼의 다른 입력과 `size` 를 맞춘다. 툴바나 표 위에서는 주변 버튼 높이에 맞춰 줄인다.
- 비밀번호는 `type="password"` 와 `autocomplete` 를 준다.

## 타입

```ts
interface AInputProps {
  modelValue?: string
  label?: string
  /** label 없이 쓸 때의 접근성 이름 */
  ariaLabel?: string
  /** 지정하지 않으면 자동 생성된다 */
  id?: string
  placeholder?: string
  disabled?: boolean
  error?: string
  /** 오류가 없을 때 입력 아래에 보이는 도움말 */
  hint?: string
  search?: boolean
  /** 참이면 값이 있을 때 오른쪽에 지우기 버튼이 생긴다 */
  clearable?: boolean
  /** 지우기 버튼의 접근성 이름 */
  clearLabel?: string
  /** 참이면 라벨 뒤에 별표를 붙이고 입력 요소에 required 를 건다 */
  required?: boolean
  type?: string
  /** outline 은 테두리, filled 는 회색으로 채운 모양. filled 는 검색창처럼 화면 위쪽에 홀로 놓이는 입력에 쓴다 */
  variant?: 'outline' | 'filled'
  /** 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

interface AInputEmits {
  'update:modelValue': (value: string) => void
  clear: () => void
}

interface AInputExposed {
  focus: () => void
  blur: () => void
  select: () => void
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { AInput } from '@mobigen/rnd-design-system'

const keyword = ref('')
</script>

<template>
  <AInput v-model="keyword" search clearable label="Search" placeholder="검색어를 입력하세요" />
  <AInput label="Default" placeholder="Email" />
  <AInput label="Disabled" placeholder="Email" disabled />
  <AInput label="Error" model-value="not-an-email" error="유효한 이메일을 입력해주세요." />
  <AInput label="Code" size="md" hint="6자까지 입력할 수 있습니다." name="code" maxlength="6" />
</template>
```

## 참고

- 검색창은 `search clearable variant="filled"` 로 만듭니다. 채운 모양은 포커스하면 흰 면과 테두리로 바뀝니다.
- `filled` 는 화면 위쪽에 홀로 놓이는 검색창에 씁니다. 다른 입력과 나란히 놓이는 폼에서는 `outline` 으로 맞춥니다.
- `clearable`을 주면 값이 있을 때 오른쪽에 지우기 버튼이 생깁니다. 누르면 값을 비우고 `clear` 이벤트를 보낸 뒤 입력에 포커스를 돌려줍니다. 비활성 상태에서는 보이지 않습니다.
- 지우기 버튼의 접근성 이름은 기본 "입력 지우기"이고 `clearLabel`로 바꿉니다.
- `modelValue`는 `String`만 받습니다. `type="number"`로 써도 값은 문자열로 전달됩니다.
