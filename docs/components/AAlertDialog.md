# Alert Dialog

Alert Dialog는 되돌릴 수 없는 동작을 실행하기 전에 사용자의 확인을 받기 위해 화면 중앙에 표시되는 모달입니다. 주로 삭제, 초기화, 권한 해제처럼 실수했을 때 되돌리기 어려운 작업에 사용됩니다. 배경을 눌러도 닫히지 않아 사용자가 취소와 확인 중 하나를 직접 고르도록 합니다.

## State

<ClientOnly><Playground name="AAlertDialog" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { AAlertDialog, AButton } from '@mobigen/rnd-design-system'

const open = ref(false)

function onConfirm() {
  // 확인 후 처리
}
</script>

<template>
  <AButton variant="secondary" @click="open = true">Open Alert Dialog</AButton>
  <AAlertDialog
    v-model="open"
    title="삭제하시겠습니까?"
    description="이 작업은 되돌릴 수 없습니다."
    cancel-text="취소"
    confirm-text="삭제"
    @confirm="onConfirm"
  />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | true, false |
| `title` | String |
| `description` | String |
| `cancelText` | String |
| `confirmText` | String |
| `width` | String |
| `confirmVariant` | primary, danger |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | false |
| `cancel` | 없음 |
| `confirm` | 없음 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- 기본 문구가 영어다. 한국어 화면에서는 `title`, `description`, `cancelText`, `confirmText`를 모두 넘겨야 한다.
