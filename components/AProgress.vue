<template>
  <div
    class="w-full h-2 rounded-full overflow-hidden bg-bg-surface-hover"
    role="progressbar"
    aria-valuemin="0"
    :aria-valuemax="max"
    :aria-valuenow="indeterminate ? undefined : clamped"
    :aria-label="ariaLabel || undefined"
  >
    <!-- 진행률을 모를 때는 값 대신 고정 폭 막대가 트랙을 지나가며 "진행 중"만 알린다 -->
    <div v-if="indeterminate" class="h-full w-2/5 rounded-full animate-indeterminate motion-reduce:animate-none" :class="fillClass" />
    <div
      v-else
      class="h-full rounded-full transition-[width] duration-(--duration-base) ease-standard"
      :class="fillClass"
      :style="{ width: `${percent}%` }"
    />
  </div>
</template>

<script setup>
/**
 * 작업 진행률을 보여주는 막대. value 는 0 ~ max 범위로 잘라서 쓴다.
 */
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  ariaLabel: { type: String, default: '' },
  /* 진행률을 알 수 없는 상태. 참이면 value 를 무시한다 */
  indeterminate: { type: Boolean, default: false },
  /* 막대 색. 용량 경고처럼 상태를 알릴 때 success, warning, danger, info 를 쓴다 */
  tone: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'success', 'warning', 'danger', 'info'].includes(v)
  }
})

const FILL_CLASS = {
  primary: 'bg-action-primary',
  success: 'bg-status-success-solid',
  warning: 'bg-status-warning-solid',
  danger: 'bg-status-danger-solid',
  info: 'bg-status-info-solid'
}
const fillClass = computed(() => FILL_CLASS[props.tone] ?? FILL_CLASS.primary)

const clamped = computed(() => Math.min(Math.max(props.value, 0), props.max))
const percent = computed(() => (props.max > 0 ? (clamped.value / props.max) * 100 : 0))
</script>
