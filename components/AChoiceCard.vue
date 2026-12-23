<template>
  <!-- 가로일 때는 카드가 남는 폭을 고르게 나누되, 좁아지면 넘치지 않고 줄바꿈한다 -->
  <div
    class="flex gap-3 font-sans"
    :class="orientation === 'horizontal' ? 'flex-wrap' : 'flex-col'"
    :role="multiple ? 'group' : 'radiogroup'"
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
          : isChecked(opt)
            ? 'cursor-pointer border-border-emphasis bg-bg-surface-hover-subtle'
            : 'cursor-pointer border-border-default bg-bg-surface hover:border-border-strong'
      ]"
    >
      <!-- 숨긴 네이티브 radio(복수 선택이면 checkbox)가 포커스, 키보드 조작, 상태 전달을 맡는다 -->
      <input
        :type="multiple ? 'checkbox' : 'radio'"
        class="sr-only"
        :name="groupName"
        :value="opt.value"
        :checked="isChecked(opt)"
        :disabled="isDisabled(opt)"
        @change="onChange(opt)"
      />
      <div>
        <div class="text-base font-semibold" :class="isDisabled(opt) ? 'text-text-disabled' : 'text-text-primary'">
          {{ opt.title }}
        </div>
        <div class="text-sm mt-0.5" :class="isDisabled(opt) ? 'text-text-disabled' : 'text-text-tertiary'">
          {{ opt.description }}
        </div>
      </div>
      <!-- 복수 선택은 원 안에 체크 표시다. 라디오의 점과 모양으로 구분되어 여러 개를 고를 수 있음이 보인다 -->
      <span
        v-if="multiple"
        aria-hidden="true"
        class="inline-flex items-center justify-center w-icon-md h-icon-md rounded-full border shrink-0"
        :class="
          isDisabled(opt)
            ? isChecked(opt)
              ? 'border-transparent bg-border-strong text-text-inverse'
              : 'border-border-disabled bg-bg-disabled'
            : isChecked(opt)
              ? 'border-transparent bg-action-primary text-text-inverse'
              : 'border-border-strong bg-bg-surface'
        "
      >
        <Check v-if="isChecked(opt)" :size="14" :stroke-width="3" />
      </span>
      <ARadioIndicator v-else size="md" :checked="isChecked(opt)" :disabled="isDisabled(opt)" />
    </label>
  </div>
</template>

<script setup>
import { computed, useId } from 'vue'
import { Check } from '@lucide/vue'
import ARadioIndicator from './internal/ARadioIndicator.vue'

const props = defineProps({
  /* 하나만 고르면 옵션의 value, multiple 이면 value 배열이다 */
  modelValue: { type: [String, Number, Array], default: null },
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
  disabled: { type: Boolean, default: false },
  /* 참이면 여러 개를 고른다. v-model 은 value 배열이고 표시는 원 안의 체크다 */
  multiple: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue'])

const autoName = useId()
const groupName = computed(() => props.name || autoName)

const selected = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : []))

function isChecked(opt) {
  return props.multiple ? selected.value.includes(opt.value) : props.modelValue === opt.value
}

function onChange(opt) {
  if (!props.multiple) return emit('update:modelValue', opt.value)
  // 옵션 순서를 지켜 배열을 다시 만든다. 고른 순서가 아니라 화면 순서로 값이 쌓여야 저장, 비교가 쉽다
  const next = isChecked(opt) ? selected.value.filter((v) => v !== opt.value) : [...selected.value, opt.value]
  emit(
    'update:modelValue',
    props.options.map((o) => o.value).filter((v) => next.includes(v))
  )
}

function isDisabled(opt) {
  return props.disabled || !!opt.disabled
}
</script>
