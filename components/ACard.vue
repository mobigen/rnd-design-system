<template>
  <div
    class="bg-bg-surface border border-border-default rounded-lg p-5 flex flex-col gap-4 font-sans"
    :class="elevationClass"
    :style="{ width }"
  >
    <!-- 제목은 화면 안에 놓이는 묶음의 소제목 크기다. 대화상자 제목(text-lg 이상)보다 작아야 띄운 창과 구분된다 -->
    <div v-if="title || description || $slots.header" class="flex flex-col gap-1">
      <slot name="header">
        <div v-if="title" class="text-base font-semibold text-text-primary">{{ title }}</div>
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
  /* 그림자 단계. 페이지에 놓는 카드는 0 을 쓴다. 2 이상은 띄운 창처럼 보인다 */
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
