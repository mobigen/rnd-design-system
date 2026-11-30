<template>
  <label
    class="flex items-center gap-2 font-sans text-base"
    :class="[disabled ? 'cursor-not-allowed text-text-disabled' : 'cursor-pointer text-text-primary', $attrs.class]"
    :style="$attrs.style"
  >
    <input
      v-bind="inputAttrs()"
      type="checkbox"
      class="sr-only peer"
      :checked="modelValue"
      :indeterminate.prop="indeterminate"
      :disabled="disabled"
      @change="onChange"
    />
    <span
      aria-hidden="true"
      class="w-icon-sm h-icon-sm rounded-sm inline-flex items-center justify-center border transition-[background,border-color] duration-(--duration-fast) ease-standard shrink-0 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring"
      :class="
        disabled
          ? 'bg-bg-disabled border-border-disabled text-text-disabled'
          : modelValue || indeterminate
            ? 'bg-action-primary border-action-primary text-text-inverse'
            : 'bg-bg-surface border-border-strong text-transparent'
      "
    >
      <Minus v-if="indeterminate" :size="11" :stroke-width="2.5" />
      <Check v-else-if="modelValue" :size="11" :stroke-width="2.5" />
    </span>
    <slot />
  </label>
</template>

<script setup>
import { useAttrs } from 'vue'
import { Check, Minus } from '@lucide/vue'

/* name·value 같은 속성이 루트 label 이 아니라 실제 input 에 붙도록 직접 나눠서 건넨다 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /* 일부만 선택된 중간 상태. 참이면 체크 대신 가로선을 보여준다 */
  indeterminate: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue'])

const attrs = useAttrs()

/* attrs 는 반응형이 아니라서 computed 로 두면 갱신되지 않는다. 렌더링할 때마다 계산한다 */
function inputAttrs() {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
}

function onChange(e) {
  emit('update:modelValue', e.target.checked)
  /* 브라우저는 누르는 순간 indeterminate 를 스스로 끈다. prop 이 그대로면 화면 표시와 어긋나므로 되돌린다 */
  e.target.indeterminate = props.indeterminate
}
</script>
