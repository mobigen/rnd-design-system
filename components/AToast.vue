<template>
  <div
    :role="variant === 'warning' || variant === 'danger' ? 'alert' : 'status'"
    class="bg-bg-elevated-2 rounded-lg p-5 flex items-center justify-between gap-8 shadow-elevation-2 font-sans"
    :style="{ width }"
  >
    <div class="flex items-start gap-3">
      <!-- 아이콘을 제목 첫 줄의 가운데에 맞춘다 -->
      <span v-if="icon" class="shrink-0 inline-flex items-center h-lh text-sm" :class="iconClass">
        <component :is="icon" aria-hidden="true" :size="16" :stroke-width="2" />
      </span>
      <div class="flex flex-col gap-2">
        <div class="text-sm font-medium text-text-primary">{{ title }}</div>
        <div v-if="description" class="text-xs text-text-tertiary">{{ description }}</div>
        <div v-if="$slots.default" class="text-xs text-text-secondary">
          <slot />
        </div>
      </div>
    </div>
    <div v-if="actionLabel || closable" class="flex items-center gap-2 shrink-0">
      <button
        v-if="actionLabel"
        type="button"
        class="h-control-sm px-3 rounded-md border-none bg-action-primary text-text-inverse text-xs cursor-pointer shrink-0 hover:bg-action-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        @click="$emit('action')"
      >
        {{ actionLabel }}
      </button>
      <button
        v-if="closable"
        type="button"
        :aria-label="closeLabel"
        class="inline-flex items-center justify-center w-icon-lg h-icon-lg p-0 rounded-sm border-none bg-transparent text-icon-default cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        @click="$emit('close')"
      >
        <X aria-hidden="true" :size="16" :stroke-width="2" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { CircleAlert, CircleCheck, TriangleAlert, CircleX, X } from '@lucide/vue'

const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  actionLabel: { type: String, default: '' },
  /* default 는 아이콘 없는 기본 모양. 그 외에는 AAlert 와 같은 상태 아이콘이 왼쪽에 붙는다 */
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'info', 'success', 'warning', 'danger'].includes(v)
  },
  /* 참이면 닫기 버튼을 그린다. 실제로 숨기는 것은 close 이벤트를 받은 호출부가 한다 */
  closable: { type: Boolean, default: false },
  closeLabel: { type: String, default: '닫기' },
  /* CSS 너비 값 */
  width: { type: String, default: '340px' }
})

defineEmits(['action', 'close'])

const icon = computed(() => ({ info: CircleAlert, success: CircleCheck, warning: TriangleAlert, danger: CircleX })[props.variant])
const iconClass = computed(
  () =>
    ({
      info: 'text-status-info-text',
      success: 'text-status-success-text',
      warning: 'text-status-warning-text',
      danger: 'text-status-danger-text'
    })[props.variant]
)
</script>
