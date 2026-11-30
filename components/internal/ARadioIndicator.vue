<template>
  <!-- class 는 루트에 그대로 전달된다 — 호출부가 peer-focus-visible:* 같은 형제 의존 클래스를 붙일 수 있어야 한다 -->
  <span
    aria-hidden="true"
    class="inline-flex items-center justify-center rounded-full border shrink-0"
    :class="[
      size === 'md' ? 'w-icon-md h-icon-md' : 'w-icon-sm h-icon-sm',
      disabled
        ? 'border-border-disabled bg-bg-disabled'
        : checked
          ? 'border-action-primary bg-bg-surface'
          : 'border-border-strong bg-bg-surface'
    ]"
  >
    <span
      v-if="checked"
      class="rounded-full"
      :class="[size === 'md' ? 'w-2.5 h-2.5' : 'w-2 h-2', disabled ? 'bg-border-strong' : 'bg-action-primary']"
    />
  </span>
</template>

<script setup>
/**
 * 라디오의 원 + 가운데 점 표시. ARadioGroup 과 AChoiceCard 가 함께 쓰는 내부 컴포넌트로,
 * 패키지 진입점(index.js)에서는 내보내지 않는다. 실제 radio input 은 호출부가 둔다.
 *
 * 점 지름은 sm 8px · md 10px — 이전 radial-gradient(0~40%) 표현이 그리던 크기와 같다.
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
