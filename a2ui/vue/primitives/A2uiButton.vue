<script setup>
import { ref } from 'vue'
import AButton from '../../../components/AButton.vue'
import AAlertDialog from '../../../components/AAlertDialog.vue'

// A2UI Button. confirm 이 있으면 누를 때 확인 창을 먼저 띄우고, 확인해야 action 을 보낸다.
// 열림 상태가 필요해 레지스트리의 렌더 함수 대신 컴포넌트로 둔다.
// 루트가 둘(버튼, 확인 창)이라 attrs 가 자동으로 붙지 않는다. 접근성 속성은 버튼에 직접 넘긴다.
defineOptions({ inheritAttrs: false })
const props = defineProps({
  /** AButton variant (primary, secondary, ghost, danger) */
  variant: { type: String, default: 'secondary' },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  /** { title, description?, confirmLabel? }. 값은 이미 해석된 글이다 */
  confirm: { type: Object, default: null },
  /** action 을 보내는 함수 */
  onAction: { type: Function, default: null }
})

const open = ref(false)

function press() {
  if (props.confirm) open.value = true
  else props.onAction?.()
}
</script>

<template>
  <AButton v-bind="$attrs" :variant="variant" :disabled="disabled" :loading="loading" @click="press"><slot /></AButton>
  <AAlertDialog
    v-if="confirm"
    v-model="open"
    :title="confirm.title"
    :description="confirm.description ?? ''"
    :confirm-text="confirm.confirmLabel ?? '확인'"
    :confirm-variant="variant === 'danger' ? 'danger' : 'primary'"
    @confirm="onAction?.()"
  />
</template>
