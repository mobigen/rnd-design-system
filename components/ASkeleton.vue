<template>
  <!-- 내용이 들어올 자리를 표시하는 회색 블록. 보조기기에는 감추고, 불러오는 중이라는 안내는 감싸는 영역의 aria-busy 로 알린다 -->
  <div v-if="variant === 'text'" aria-hidden="true" class="flex flex-col gap-2" :style="{ width }">
    <span
      v-for="n in lines"
      :key="n"
      class="skeleton block h-3 rounded-sm"
      :class="{ 'skeleton-pulse': animated }"
      :style="{ width: n === lines && lines > 1 ? '60%' : '100%' }"
    />
  </div>
  <span
    v-else
    aria-hidden="true"
    class="skeleton block shrink-0"
    :class="[variant === 'circle' ? 'rounded-full' : 'rounded-md', { 'skeleton-pulse': animated }]"
    :style="{ width, height: variant === 'circle' ? width : height }"
  />
</template>

<script setup>
defineProps({
  /* text 는 여러 줄 글, rect 는 이미지·카드, circle 은 아바타 자리 */
  variant: {
    type: String,
    default: 'text',
    validator: (v) => ['text', 'rect', 'circle'].includes(v)
  },
  /* CSS 너비 값. circle 은 이 값을 높이로도 쓴다 */
  width: { type: String, default: '100%' },
  /* rect 의 CSS 높이 값 */
  height: { type: String, default: '80px' },
  /* text 의 줄 수. 마지막 줄은 짧게 그린다 */
  lines: { type: Number, default: 3 },
  animated: { type: Boolean, default: true }
})
</script>

<style scoped>
.skeleton {
  background: var(--color-bg-surface-hover);
}
.skeleton-pulse {
  animation: skeleton-pulse 1.6s var(--easing-standard) infinite;
}
@keyframes skeleton-pulse {
  50% {
    opacity: 0.5;
  }
}
@media (prefers-reduced-motion: reduce) {
  .skeleton-pulse {
    animation: none;
  }
}
</style>
