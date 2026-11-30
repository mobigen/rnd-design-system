<template>
  <div
    class="bg-bg-surface border border-border-default rounded-lg p-5 flex flex-col gap-6 font-sans"
    :class="elevationClass"
    :style="{ width }"
  >
    <div v-if="title || description || $slots.header" class="flex flex-col gap-1.5">
      <slot name="header">
        <div v-if="title" class="text-2xl font-semibold text-text-primary">{{ title }}</div>
        <div v-if="description" class="text-sm text-text-tertiary">{{ description }}</div>
      </slot>
    </div>
    <div class="flex flex-col gap-4">
      <slot />
    </div>
    <div v-if="$slots.footer" class="flex gap-2" :class="footerAlignClass">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  /* CSS 너비 값. '100%' 를 주면 부모 폭을 따른다 */
  width: { type: String, default: '300px' },
  elevation: {
    type: Number,
    default: 0,
    validator: (v) => [0, 1, 2, 3].includes(v)
  },
  footerAlign: {
    type: String,
    default: 'between',
    validator: (v) => ['between', 'end', 'start'].includes(v)
  }
})

const elevationClass = computed(() => ['', 'shadow-elevation-1', 'shadow-elevation-2', 'shadow-elevation-3'][props.elevation])
const footerAlignClass = computed(() => ({ between: 'justify-between', end: 'justify-end', start: 'justify-start' })[props.footerAlign])
</script>
