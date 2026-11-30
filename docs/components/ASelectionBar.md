# Selection Bar

Selection Bar는 목록에서 여러 항목을 고르면 화면 아래쪽에 나타나는 동작 막대입니다. 주로 여러 파일을 한꺼번에 내려받거나 삭제하는 것처럼 선택한 항목 전체에 같은 동작을 실행할 때 사용됩니다. 선택한 개수를 함께 보여 주고, 선택을 모두 해제하면 사라집니다.

## State

<ClientOnly><Playground name="ASelectionBar" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ASelectionBar, AButton } from '@mobigen/rnd-design-system'

const selectedCount = ref(2)
</script>

<template>
  <ASelectionBar :count="selectedCount">
    <button type="button" @click="selectedCount = 0">선택 해제</button>
    <AButton variant="primary">다운로드</AButton>
  </ASelectionBar>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `count` | Number (필수) |
| `label` | String |
| `clearLabel` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `clear` | 없음 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- `clearLabel`을 넘기면 "선택 해제" 버튼이 내장된다. 누르면 `clear` 이벤트만 발생하고, 선택을 비우는 것은 호출부가 한다.
- 화면 하단에 고정되어 페이지 맨 아래 내용을 가린다. 가려지지 않게 하려면 호출부가 페이지 아래에 여백을 둬야 한다.
