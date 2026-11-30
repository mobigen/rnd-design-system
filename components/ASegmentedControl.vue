<template>
  <div
    ref="root"
    class="inline-flex items-center gap-0.5 p-0.5 rounded-md font-sans"
    :class="disabled ? 'bg-bg-disabled' : 'bg-bg-surface-hover'"
    role="radiogroup"
    :aria-label="ariaLabel || undefined"
    :aria-disabled="disabled ? true : undefined"
    @keydown="onKeydown"
  >
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="radio"
      :aria-checked="modelValue === opt.value"
      :tabindex="opt.value === tabStop ? 0 : -1"
      :disabled="isDisabled(opt)"
      class="inline-flex items-center rounded-sm font-medium border-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      :class="[
        size === 'md' ? 'h-control-md px-3 text-sm' : 'h-control-sm px-2.5 text-xs',
        modelValue === opt.value ? 'bg-bg-surface' : 'bg-transparent',
        isDisabled(opt)
          ? 'text-text-disabled cursor-not-allowed'
          : modelValue === opt.value
            ? 'text-text-primary cursor-pointer'
            : 'text-text-tertiary hover:text-text-primary cursor-pointer'
      ]"
      @click="$emit('update:modelValue', opt.value)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<script setup>
/**
 * 소수의 선택지 중 하나를 고르는 알약 트랙 토글(예: 밀도 좁게/보통/넓게).
 * ARadioGroup과 의미는 같지만(상호배타 단일 선택) 세로 목록이 아니라
 * 가로로 눌린 트랙 안에 촘촘히 배치되는 게 다르다 — 뷰 옵션·정렬 방향처럼
 * 폼 필드라기보다 "지금 화면을 어떻게 보여줄지"를 고르는 가벼운 토글에 쓴다.
 */
import { ref, computed, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: [String, Number], required: true },
  options: { type: Array, required: true }, // [{ value, label, disabled }]
  ariaLabel: { type: String, default: '' },
  /* 참이면 모든 옵션이 비활성이 된다 */
  disabled: { type: Boolean, default: false },
  /* 기본 sm 은 size prop 이 없던 때의 모양(28px)과 같다 */
  size: {
    type: String,
    default: 'sm',
    validator: (v) => ['sm', 'md'].includes(v)
  }
})
const emit = defineEmits(['update:modelValue'])

const root = ref(null)

function isDisabled(opt) {
  return props.disabled || !!opt.disabled
}

/* radio 그룹 관례 — Tab 으로는 선택된 항목에만 멈추고, 방향키가 포커스와 선택을 함께 옮긴다.
   선택된 항목이 없거나 비활성이면 첫 활성 항목에 멈춘다 */
const tabStop = computed(() => {
  const selected = props.options.find((o) => o.value === props.modelValue)
  if (selected && !isDisabled(selected)) return selected.value
  return props.options.find((o) => !isDisabled(o))?.value
})

function onKeydown(e) {
  const n = props.options.length
  if (!n) return
  const current = Math.max(
    0,
    props.options.findIndex((o) => o.value === props.modelValue)
  )
  /* 시작 위치와 방향을 정한 뒤, 비활성 옵션을 건너뛰며 첫 활성 옵션을 찾는다 */
  let start
  let step
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') [start, step] = [current + 1, 1]
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') [start, step] = [current - 1, -1]
  else if (e.key === 'Home') [start, step] = [0, 1]
  else if (e.key === 'End') [start, step] = [n - 1, -1]
  else return
  e.preventDefault()
  let next = -1
  for (let i = 0; i < n; i++) {
    const idx = (((start + i * step) % n) + n) % n
    if (!isDisabled(props.options[idx])) {
      next = idx
      break
    }
  }
  if (next < 0) return
  emit('update:modelValue', props.options[next].value)
  nextTick(() => root.value?.querySelectorAll('[role=radio]')[next]?.focus())
}
</script>
