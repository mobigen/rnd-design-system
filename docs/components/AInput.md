# Input

Input은 글자를 한 줄로 입력받는 입력칸입니다.

## State

<ClientOnly><Playground name="AInput" /></ClientOnly>

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | String |
| `label` | String |
| `ariaLabel` | String |
| `id` | String |
| `placeholder` | String |
| `disabled` | true, false |
| `error` | String |
| `hint` | String |
| `search` | true, false |
| `clearable` | true, false |
| `clearLabel` | String |
| `required` | true, false |
| `type` | String |
| `size` | sm, md, lg, xl |
| `variant` | outline, filled |

`name`, `autocomplete`, `maxlength` 같은 속성은 입력 요소에 그대로 전달됩니다.

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | String |
| `clear` | 없음 |

## Methods

| 이름 | 설명 |
| --- | --- |
| `focus()` | `<input>`에 포커스를 줍니다. |
| `blur()` | `<input>`의 포커스를 뺍니다. |
| `select()` | `<input>`의 내용을 모두 선택합니다. |

템플릿 ref로 호출합니다.

## Notes

- 검색창은 `search clearable variant="filled"` 로 만듭니다. 채운 모양은 포커스하면 흰 면과 테두리로 바뀝니다.
- `filled` 는 화면 위쪽에 홀로 놓이는 검색창에 씁니다. 다른 입력과 나란히 놓이는 폼에서는 `outline` 으로 맞춥니다.
- `clearable`을 주면 값이 있을 때 오른쪽에 지우기 버튼이 생깁니다. 누르면 값을 비우고 `clear` 이벤트를 보낸 뒤 입력에 포커스를 돌려줍니다. 비활성 상태에서는 보이지 않습니다.
- 지우기 버튼의 접근성 이름은 기본 "입력 지우기"이고 `clearLabel`로 바꿉니다.
- `modelValue`는 `String`만 받습니다. `type="number"`로 써도 값은 문자열로 전달됩니다.
