<template>
  <div class="flex items-center gap-3 w-full">
    <!-- 손잡이 위치를 이 요소의 폭 기준으로 계산하므로, 값 표시는 이 요소 밖(형제)에 둔다 -->
    <div class="relative flex items-center flex-1 min-w-0 h-5" :class="disabled ? 'cursor-not-allowed' : 'cursor-pointer'">
      <div class="w-full h-2 rounded-full overflow-hidden bg-bg-surface-hover">
        <div class="h-full rounded-full" :class="disabled ? 'bg-border-strong' : 'bg-action-primary'" :style="{ width: `${percent}%` }" />
      </div>
      <!-- 실제 조작은 네이티브 range 가 맡는다 — 키보드(방향키·Home·End)와 보조기기 지원을 그대로 얻기 위해 투명하게 위에 덮는다 -->
      <input
        type="range"
        class="peer absolute inset-0 w-full h-full m-0 opacity-0 cursor-[inherit]"
        :min="min"
        :max="max"
        :step="step"
        :value="modelValue"
        :disabled="disabled"
        :aria-label="ariaLabel || undefined"
        :aria-valuetext="showValue ? formatValue(modelValue) : undefined"
        @input="$emit('update:modelValue', Number($event.target.value))"
      />
      <span
        aria-hidden="true"
        class="absolute top-0 w-5 h-5 rounded-full border-2 bg-bg-surface box-border pointer-events-none peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring"
        :class="disabled ? 'border-border-strong' : 'border-action-primary'"
        :style="{ left: `calc(${percent}% - ${(percent / 100) * 20}px)` }"
      />
    </div>
    <!-- 같은 글을 range 의 aria-valuetext 로 넘기므로, 두 번 읽히지 않게 화면 표시용으로만 둔다 -->
    <span
      v-if="showValue"
      aria-hidden="true"
      class="shrink-0 min-w-10 text-right font-sans text-sm tabular-nums"
      :class="disabled ? 'text-text-disabled' : 'text-text-secondary'"
      >{{ formatValue(modelValue) }}</span
    >
  </div>
</template>

<script setup>
/**
 * 범위 안에서 값을 끌어서 고르는 입력.
 */
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  disabled: { type: Boolean, default: false },
  ariaLabel: { type: String, default: '' },
  /* 참이면 오른쪽에 현재 값을 숫자로 보여준다 */
  showValue: { type: Boolean, default: false },
  /* 표시할 문자열을 만드는 함수(단위·자릿수 등). showValue 일 때만 쓰이며, 같은 글을 보조기기에도 읽어 준다 */
  formatValue: { type: Function, default: (v) => String(v) }
})

defineEmits(['update:modelValue'])

const percent = computed(() => {
  const span = props.max - props.min
  if (span <= 0) return 0
  return ((Math.min(Math.max(props.modelValue, props.min), props.max) - props.min) / span) * 100
})
</script>
