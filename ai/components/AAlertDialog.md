<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AAlertDialog

Alert Dialog는 되돌릴 수 없는 동작을 실행하기 전에 사용자의 확인을 받기 위해 화면 중앙에 표시되는 모달입니다. 주로 삭제, 초기화, 권한 해제처럼 실수했을 때 되돌리기 어려운 작업에 사용됩니다. 배경을 눌러도 닫히지 않아 사용자가 취소와 확인 중 하나를 직접 고르도록 합니다.

- 분류: 겹쳐 띄우기
- 관련: [AButton](AButton.md), [ADialog](ADialog.md), [AToast](AToast.md)

## 쓰는 경우

- 삭제, 초기화, 권한 해제처럼 되돌릴 수 없는 동작을 실행하기 직전의 확인
- 저장하지 않은 변경을 버리고 나가기 전의 확인

## 쓰지 않는 경우

- 확인하면서 값을 입력받아야 하는 경우 → ADialog
- 동작 결과를 알리기만 하는 경우 → AToast
- 되돌릴 수 있는 동작 → 확인 없이 실행하고 AToast 로 결과를 알린다

## 규칙

- `v-model` 에 `boolean` 상태를 연결하고, 실행 버튼의 `@click` 에서 `true` 로 바꿔 연다.
- 기본은 확인과 취소 모두 대화상자가 스스로 닫힌다. 이때 `@confirm` 에서 다시 닫지 말고 실제 동작만 실행한다.
- 서버 요청처럼 기다려야 하는 동작은 `:close-on-confirm="false"` 와 `:loading` 을 함께 주고, `@confirm` 에서 처리가 끝나면 `v-model` 을 `false` 로 바꿔 닫는다.
- `loading` 은 `finally` 에서 `false` 로 되돌린다. 실패하면 창을 열어 둔 채 오류를 AToast 로 알린다.
- 결과(성공 알림)는 닫힌 뒤 AToast 로 보여 준다.
- 삭제처럼 파괴적인 동작이면 `confirmVariant="danger"` 를 준다. 기본값은 `primary` 다.
- `title` 은 대상을 넣은 질문으로("'월간 보고서'를 삭제할까요?"), `confirmText` 는 동작 동사로("삭제") 쓴다.
- 기본 슬롯에는 함께 지워지는 항목 목록처럼 추가 설명만 넣는다. 입력 요소를 넣지 않는다.
- 여러 행에서 같은 대화상자를 쓰면 대상을 별도 상태에 담아 두고 `@confirm` 에서 그 대상으로 실행한다.

## 타입

```ts
interface AAlertDialogProps {
  modelValue?: boolean
  title?: string
  description?: string
  cancelText?: string
  confirmText?: string
  /** 대화상자 너비(CSS 값) */
  width?: string
  /** 확인 버튼의 AButton variant. 삭제처럼 위험한 동작에는 danger */
  confirmVariant?: 'primary' | 'danger'
  /** 참이면 확인 버튼이 처리 중 모양이 되고 취소 버튼과 Escape 닫기를 막는다. 처리가 끝날 때까지 창을 열어 두려는 것 */
  loading?: boolean
  /** false 면 확인 시 confirm 만 보내고 닫지 않는다. 비동기 처리가 끝난 뒤 호출부가 v-model 을 false 로 바꿔 닫는다 */
  closeOnConfirm?: boolean
}

interface AAlertDialogEmits {
  'update:modelValue': (value: boolean) => void
  cancel: () => void
  confirm: () => void
}

interface AAlertDialogSlots {
  default?: (props: Record<string, never>) => any
}
```

## 예시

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

처리가 끝날 때까지 대화상자 안에 진행 상태를 보이려면 `close-on-confirm` 을 끄고 `loading` 을 연결합니다. 처리가 끝나면 호출부가 직접 닫습니다.

```vue
<script setup>
import { ref } from 'vue'
import { AAlertDialog, AButton } from '@mobigen/rnd-design-system'

const open = ref(false)
const deleting = ref(false)

async function onConfirm() {
  deleting.value = true
  try {
    await deleteReport() // 실제 삭제 요청
    open.value = false
  } catch (e) {
    // 실패하면 창을 열어 둔 채 오류를 알린다
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <AButton variant="danger" @click="open = true">삭제</AButton>
  <AAlertDialog
    v-model="open"
    title="'월간 보고서'를 삭제할까요?"
    description="삭제한 보고서는 되돌릴 수 없습니다."
    cancel-text="취소"
    confirm-text="삭제"
    confirm-variant="danger"
    :close-on-confirm="false"
    :loading="deleting"
    @confirm="onConfirm"
  />
</template>
```

## 참고

- 기본 문구(`정말 진행할까요?`, `계속` 등)는 어떤 동작인지 알려 주지 않는다. `title`, `description`, `confirmText`에 실제 동작("데이터셋 삭제")을 넣는다.
- 기본(`closeOnConfirm` 참)은 확인을 누르면 `update:modelValue(false)` 와 `confirm` 을 함께 보내 바로 닫힌다.
- `closeOnConfirm` 이 거짓이면 `confirm` 만 보낸다. 처리가 끝나면 호출부가 `v-model` 을 `false` 로 바꿔 닫는다.
- `loading` 이 참이면 확인 버튼이 회전 아이콘을 보이며 클릭을 받지 않고, 취소 버튼과 Escape 닫기도 막힌다. 처리가 실패해도 `loading` 을 거짓으로 되돌려야 사용자가 창을 닫을 수 있다.
