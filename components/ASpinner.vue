<template>
  <span role="status" class="inline-flex items-center gap-2 font-sans" :class="TEXT_CLASS[size]">
    <svg aria-hidden="true" class="spinner shrink-0" :width="PX[size]" :height="PX[size]" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" stroke="var(--color-border-default)" stroke-width="3" />
      <path d="M21.5 12A9.5 9.5 0 0 0 12 2.5" stroke="var(--color-action-primary)" stroke-width="3" stroke-linecap="round" />
    </svg>
    <!-- showLabel 이 거짓이어도 글자는 보조기기에 읽힌다 -->
    <span :class="showLabel ? 'text-text-secondary' : 'sr-only'">{{ label }}</span>
  </span>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  label: { type: String, default: '불러오는 중' },
  /* 참이면 아이콘 옆에 label 글자를 보인다 */
  showLabel: { type: Boolean, default: false }
})

const PX = { sm: 16, md: 24, lg: 32 }
const TEXT_CLASS = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' }
</script>

<style scoped>
.spinner {
  animation: spinner-rotate 0.8s linear infinite;
}
@keyframes spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}
/* 동작 줄이기 설정에서는 회전을 아주 느리게 바꿔 진행 중이라는 표시만 남긴다 */
@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation-duration: 3s;
  }
}
</style>
