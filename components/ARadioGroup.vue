<template>
  <div
    class="flex font-sans text-base"
    :class="orientation === 'horizontal' ? 'flex-row flex-wrap gap-x-5 gap-y-3' : 'flex-col gap-3'"
    role="radiogroup"
    :aria-label="ariaLabel || undefined"
    :aria-orientation="orientation === 'horizontal' ? 'horizontal' : undefined"
    :aria-disabled="disabled ? true : undefined"
  >
    <label
      v-for="opt in options"
      :key="opt.value"
      class="flex items-center gap-2"
      :class="isDisabled(opt) ? 'cursor-not-allowed text-text-disabled' : 'cursor-pointer text-text-primary'"
    >
      <!-- 숨긴 네이티브 radio 가 포커스·방향키 이동·상태 전달을 맡는다 (ACheckbox 와 같은 방식) -->
      <input
        type="radio"
        class="sr-only peer"
        :name="groupName"
        :value="opt.value"
        :checked="modelValue === opt.value"
        :disabled="isDisabled(opt)"
        @change="$emit('update:modelValue', opt.value)"
      />
      <ARadioIndicator
        :checked="modelValue === opt.value"
        :disabled="isDisabled(opt)"
        class="transition-[background,border-color] duration-(--duration-fast) ease-standard peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring"
      />
      {{ opt.label }}
    </label>
  </div>
</template>

<script setup>
import { computed, useId } from 'vue'
import ARadioIndicator from './internal/ARadioIndicator.vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: null },
  options: {
    type: Array,
    required: true
    // [{ value, label, disabled }]
  },
  ariaLabel: { type: String, default: '' },
  /* form 으로 제출할 때의 필드 이름. 지정하지 않으면 그룹마다 고유한 값이 자동 생성된다 */
  name: { type: String, default: '' },
  orientation: {
    type: String,
    default: 'vertical',
    validator: (v) => ['vertical', 'horizontal'].includes(v)
  },
  /* 참이면 모든 옵션이 비활성이 된다 */
  disabled: { type: Boolean, default: false }
})

defineEmits(['update:modelValue'])

/* 같은 그룹의 radio 끼리만 방향키로 이동하도록 인스턴스마다 고유한 name 을 쓴다 */
const autoName = useId()
const groupName = computed(() => props.name || autoName)

function isDisabled(opt) {
  return props.disabled || !!opt.disabled
}
</script>
