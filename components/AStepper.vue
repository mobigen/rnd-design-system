<template>
  <ol
    :aria-label="ariaLabel || undefined"
    class="m-0 p-0 list-none flex font-sans"
    :class="orientation === 'vertical' ? 'flex-col' : 'flex-row items-start'"
  >
    <li
      v-for="(step, i) in steps"
      :key="i"
      class="relative flex min-w-0"
      :class="orientation === 'vertical' ? 'gap-3 pb-6 last:pb-0' : 'flex-1 flex-col items-center gap-2 px-2 text-center'"
      :aria-current="i === current ? 'step' : undefined"
    >
      <!-- 단계 사이 연결선. 지난 단계까지는 진한 색으로 칠한다 -->
      <span
        v-if="i < steps.length - 1"
        aria-hidden="true"
        class="absolute transition-colors duration-(--duration-base) ease-standard"
        :class="[
          orientation === 'vertical'
            ? 'left-[15px] top-9 bottom-1 w-0.5'
            : 'top-[15px] left-[calc(50%+22px)] right-[calc(-50%+22px)] h-0.5',
          i < current ? 'bg-action-primary' : 'bg-border-default'
        ]"
      />
      <component
        :is="isClickable(i) ? 'button' : 'span'"
        :type="isClickable(i) ? 'button' : undefined"
        class="relative z-[1] shrink-0 inline-flex items-center justify-center w-8 h-8 p-0 rounded-full border-2 text-sm font-semibold box-border transition-colors duration-(--duration-base) ease-standard"
        :class="[
          circleClass(i),
          isClickable(i)
            ? 'cursor-pointer hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring'
            : ''
        ]"
        :aria-label="isClickable(i) ? `${step.label} ${goLabel}` : undefined"
        @click="isClickable(i) && $emit('update:current', i)"
      >
        <CircleAlert v-if="step.error" aria-hidden="true" :size="16" :stroke-width="2.25" />
        <Check v-else-if="i < current" aria-hidden="true" :size="16" :stroke-width="2.5" />
        <span v-else aria-hidden="true">{{ i + 1 }}</span>
      </component>
      <div class="min-w-0 flex flex-col gap-0.5" :class="orientation === 'vertical' ? 'pt-1' : ''">
        <span class="text-sm font-medium" :class="labelClass(i)">
          {{ step.label }}
          <span class="sr-only">{{ statusText(i) }}</span>
        </span>
        <span v-if="step.description" class="text-xs text-text-tertiary">{{ step.description }}</span>
      </div>
    </li>
  </ol>
</template>

<script setup>
import { Check, CircleAlert } from '@lucide/vue'

const props = defineProps({
  /* [{ label, description, error }] */
  steps: { type: Array, default: () => [] },
  /* 현재 단계의 순번 (0부터) */
  current: { type: Number, default: 0 },
  orientation: {
    type: String,
    default: 'horizontal',
    validator: (v) => ['horizontal', 'vertical'].includes(v)
  },
  /* 참이면 지난 단계를 눌러 되돌아갈 수 있다 */
  clickable: { type: Boolean, default: false },
  ariaLabel: { type: String, default: '진행 단계' },
  goLabel: { type: String, default: '단계로 이동' },
  /* 보조기기에 읽히는 단계 상태 */
  statusLabels: {
    type: Object,
    default: () => ({ complete: '완료', current: '진행 중', upcoming: '예정', error: '오류' })
  }
})

defineEmits(['update:current'])

const isClickable = (i) => props.clickable && i < props.current

function circleClass(i) {
  if (props.steps[i]?.error) return 'border-status-danger-text bg-status-danger-text text-text-inverse'
  if (i < props.current) return 'border-action-primary bg-action-primary text-text-inverse'
  if (i === props.current) return 'border-action-primary bg-bg-surface text-link'
  return 'border-border-default bg-bg-surface text-text-tertiary'
}
function labelClass(i) {
  if (props.steps[i]?.error) return 'text-status-danger-text'
  return i <= props.current ? 'text-text-primary' : 'text-text-tertiary'
}
function statusText(i) {
  const s = props.statusLabels
  if (props.steps[i]?.error) return `(${s.error})`
  if (i < props.current) return `(${s.complete})`
  if (i === props.current) return `(${s.current})`
  return `(${s.upcoming})`
}
</script>
