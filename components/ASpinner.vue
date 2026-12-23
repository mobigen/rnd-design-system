<template>
  <span role="status" class="inline-flex items-center gap-2 font-sans" :class="TEXT_CLASS[size]">
    <svg aria-hidden="true" class="spinner shrink-0" :width="PX[size]" :height="PX[size]" viewBox="0 0 24 24" fill="none">
      <!-- 선은 가늘게(24 기준 2, 실제 크기 16/24/32px 에서 1.3/2/2.7px) 두고 바탕 원은 옅은 구분선 색으로 눌러 움직이는 호만 보이게 한다 -->
      <circle cx="12" cy="12" r="10" stroke="var(--color-border-subtle)" stroke-width="2" />
      <!-- 둘레 62.8 가운데 약 100도(18)만 그린다 -->
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="var(--color-action-primary)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-dasharray="18 62.8"
        transform="rotate(-90 12 12)"
      />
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
