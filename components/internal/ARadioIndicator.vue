<template>
  <!-- class 는 루트에 그대로 전달된다 — 호출부가 peer-focus-visible:* 같은 형제 의존 클래스를 붙일 수 있어야 한다 -->
  <span
    aria-hidden="true"
    class="inline-flex items-center justify-center rounded-full border shrink-0"
    :class="[
      size === 'md' ? 'w-icon-md h-icon-md' : 'w-icon-sm h-icon-sm',
      disabled
        ? checked
          ? 'border-transparent bg-border-strong'
          : 'border-border-disabled bg-bg-disabled'
        : checked
          ? 'border-transparent bg-action-primary'
          : 'border-border-strong bg-bg-surface'
    ]"
  >
    <span v-if="checked" class="rounded-full" :class="size === 'md' ? 'w-2 h-2 bg-bg-surface' : 'w-1.5 h-1.5 bg-bg-surface'" />
  </span>
</template>

<script setup>
/**
 * 라디오의 원 + 가운데 점 표시. ARadioGroup 과 AChoiceCard 가 함께 쓰는 내부 컴포넌트로,
 * 패키지 진입점(index.js)에서는 내보내지 않는다. 실제 radio input 은 호출부가 둔다.
 *
 * 고르면 원을 주 색으로 채우고 가운데에 흰 점을 둔다. 테두리 원에 파란 점보다 고른 상태가 한눈에 보인다.
 * 흰 점 지름은 sm 6px, md 8px 이다.
 */
defineProps({
  checked: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  size: {
    type: String,
    default: 'sm',
    validator: (v) => ['sm', 'md'].includes(v)
  }
})
</script>
