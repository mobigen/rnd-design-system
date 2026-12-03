<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ADialog

Dialog는 사용자가 특정 작업에 집중하도록 화면 중앙에 표시되는 창입니다. 주로 짧은 입력, 설정 변경, 내용 확인처럼 현재 화면을 벗어나지 않고 처리할 작업에 사용됩니다. 열려 있는 동안 뒤쪽 화면의 조작을 막아 사용자가 창 안의 작업을 먼저 마치도록 합니다.

- 분류: 겹쳐 띄우기
- 관련: [AAlertDialog](AAlertDialog.md), [ASheet](ASheet.md), [APopover](APopover.md), [AButton](AButton.md)

## 쓰는 경우

- 이름 바꾸기, 짧은 설정처럼 입력 항목이 몇 개 안 되는 작업을 현재 화면에서 처리하는 경우
- 작업을 이어가기 전에 내용을 확인받거나 한 가지를 고르게 하는 경우

## 쓰지 않는 경우

- 삭제처럼 되돌릴 수 없는 동작의 확인 → AAlertDialog
- 목록을 보면서 상세를 확인하거나 입력 항목이 많은 편집 → ASheet
- 버튼 옆의 작은 설정, 필터 조건 → APopover
- 방금 한 동작의 결과 알림 → AToast

## 규칙

- `v-model` 로 연결한다. `:model-value` 만 주면 Escape, 배경 클릭, 닫기 버튼이 창을 닫지 못한다.
- `title` 을 준다. 제목을 보이지 않을 때만 `ariaLabel` 을 쓴다.
- 버튼은 `footer` 슬롯에 둔다. 왼쪽에 `secondary` 취소(슬롯의 `close` 호출), 오른쪽 끝에 `primary` 실행 버튼 하나다.
- 실행 버튼은 처리가 끝난 뒤 호출부가 `v-model` 값을 `false` 로 바꿔 닫는다. 처리 중에는 버튼에 `loading` 을 켠다.
- `footer` 는 본문 슬롯 밖에 그려진다. 본문을 `<form>` 으로 감싸도 실행 버튼은 그 폼에 속하지 않으므로 버튼 `@click` 에서 검증하고 제출한다.
- 입력 중인 내용이 실수로 사라지면 안 되는 경우 `:closable="false"` 로 배경 클릭과 Escape 닫기를 막는다.
- 기본 너비가 좁다. 입력 폼을 넣을 때는 `width` 를 CSS 값으로 넘긴다.

## 타입

```ts
interface ADialogProps {
  modelValue?: boolean
  title?: string
  description?: string
  width?: string
  /** title 이 없을 때 쓰는 접근성 이름 */
  ariaLabel?: string
  /** false 면 배경 클릭·Escape 로 닫히지 않는다(닫기 버튼과 footer 의 close 는 그대로 동작) */
  closable?: boolean
  /** 오른쪽 위 닫기(X) 버튼 표시 */
  showClose?: boolean
  /** 닫기 버튼의 접근성 이름 */
  closeLabel?: string
}

interface ADialogEmits {
  'update:modelValue': (value: boolean) => void
}

interface ADialogSlots {
  default?: (props: Record<string, never>) => any
  footer?: (props: { close: () => void }) => any
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ADialog, AInput, AButton } from '@mobigen/rnd-design-system'

const open = ref(false)
</script>

<template>
  <AButton variant="secondary" @click="open = true">Open Dialog</AButton>

  <ADialog v-model="open" title="Edit profile" description="Make changes to your profile here.">
    <AInput label="Name" model-value="Pedro Duarte" />
    <template #footer="{ close }">
      <AButton variant="secondary" @click="close">Cancel</AButton>
      <AButton variant="primary" @click="open = false">Save changes</AButton>
    </template>
  </ADialog>
</template>
```

## 참고

- `title`도 `ariaLabel`도 없으면 대화상자에 접근성 이름이 붙지 않는다.
