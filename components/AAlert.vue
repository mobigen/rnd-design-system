<template>
  <div
    class="rounded-lg border px-6 py-4 flex gap-3 font-sans"
    :class="[borderClass, bgClass]"
    :role="variant === 'warning' || variant === 'danger' ? 'alert' : 'status'"
  >
    <!-- 아이콘을 제목 첫 줄의 가운데에 맞춘다: 제목과 같은 글자 크기의 한 줄 높이(1lh) 안에서 세로 가운데 정렬 -->
    <span class="shrink-0 inline-flex items-center h-lh text-base" :class="accentTextClass">
      <component :is="icon" aria-hidden="true" :size="16" :stroke-width="2" />
    </span>
    <div>
      <div v-if="title || $slots.title" class="text-base font-semibold" :class="accentTextClass">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="description" class="text-sm text-text-secondary">{{ description }}</div>
      <div v-if="$slots.default" class="flex flex-wrap items-center gap-2 mt-3">
        <slot />
      </div>
    </div>
    <button
      v-if="closable"
      type="button"
      :aria-label="closeLabel"
      class="shrink-0 ml-auto self-start inline-flex items-center justify-center w-icon-lg h-icon-lg p-0 rounded-sm border-none bg-transparent text-icon-default cursor-pointer hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      @click="$emit('close')"
    >
      <X aria-hidden="true" :size="16" :stroke-width="2" />
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { CircleAlert, CircleCheck, TriangleAlert, CircleX, X } from '@lucide/vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'info',
    validator: (v) => ['info', 'success', 'warning', 'danger'].includes(v)
  },
  /* title 슬롯을 쓰면 생략할 수 있다 */
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  /* 참이면 닫기 버튼을 그린다. 실제로 숨기는 것은 close 이벤트를 받은 호출부가 한다 */
  closable: { type: Boolean, default: false },
  closeLabel: { type: String, default: '닫기' }
})

defineEmits(['close'])

const icon = computed(
  () =>
    ({
      info: CircleAlert,
      success: CircleCheck,
      warning: TriangleAlert,
      danger: CircleX
    })[props.variant]
)

const borderClass = computed(
  () =>
    ({
      info: 'border-border-default',
      success: 'border-status-success-border',
      warning: 'border-status-warning-border',
      danger: 'border-status-danger-border'
    })[props.variant]
)

const bgClass = computed(
  () =>
    ({
      info: 'bg-bg-surface',
      success: 'bg-status-success-bg',
      warning: 'bg-status-warning-bg',
      danger: 'bg-status-danger-bg'
    })[props.variant]
)

const accentTextClass = computed(
  () =>
    ({
      info: 'text-text-primary',
      success: 'text-status-success-text',
      warning: 'text-status-warning-text',
      danger: 'text-status-danger-text'
    })[props.variant]
)
</script>
