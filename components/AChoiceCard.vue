<template>
  <!-- 가로일 때는 카드가 남는 폭을 고르게 나누되, 좁아지면 넘치지 않고 줄바꿈한다 -->
  <div
    class="flex gap-3 font-sans"
    :class="orientation === 'horizontal' ? 'flex-wrap' : 'flex-col'"
    role="radiogroup"
    :aria-label="ariaLabel || undefined"
    :aria-orientation="orientation === 'horizontal' ? 'horizontal' : undefined"
    :aria-disabled="disabled ? true : undefined"
  >
    <label
      v-for="opt in options"
      :key="opt.value"
      class="rounded-lg border p-4 flex justify-between items-start gap-4 transition-[background,border-color] duration-(--duration-fast) ease-standard has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus-ring"
      :class="[
        orientation === 'horizontal' && 'flex-1 min-w-48',
        isDisabled(opt)
          ? 'cursor-not-allowed border-border-disabled bg-bg-disabled'
          : modelValue === opt.value
            ? 'cursor-pointer border-border-emphasis bg-bg-surface-hover-subtle'
            : 'cursor-pointer border-border-default bg-bg-surface hover:border-border-strong'
      ]"
    >
      <!-- 숨긴 네이티브 radio 가 포커스·방향키 이동·상태 전달을 맡는다 -->
      <input
        type="radio"
        class="sr-only"
        :name="groupName"
        :value="opt.value"
        :checked="modelValue === opt.value"
        :disabled="isDisabled(opt)"
        @change="$emit('update:modelValue', opt.value)"
      />
      <div>
        <div class="text-base font-semibold" :class="isDisabled(opt) ? 'text-text-disabled' : 'text-text-primary'">
          {{ opt.title }}
        </div>
        <div class="text-sm mt-0.5" :class="isDisabled(opt) ? 'text-text-disabled' : 'text-text-tertiary'">
          {{ opt.description }}
        </div>
      </div>
      <ARadioIndicator size="md" :checked="modelValue === opt.value" :disabled="isDisabled(opt)" />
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
    // [{ value, title, description, disabled }]
  },
  ariaLabel: { type: String, default: '' },
  /* form 으로 제출할 때의 필드 이름. 지정하지 않으면 그룹마다 고유한 값이 자동 생성된다 */
  name: { type: String, default: '' },
  orientation: {
    type: String,
    default: 'vertical',
    validator: (v) => ['vertical', 'horizontal'].includes(v)
  },
  /* 참이면 모든 카드가 비활성이 된다 */
  disabled: { type: Boolean, default: false }
})

defineEmits(['update:modelValue'])

const autoName = useId()
const groupName = computed(() => props.name || autoName)

function isDisabled(opt) {
  return props.disabled || !!opt.disabled
}
</script>
