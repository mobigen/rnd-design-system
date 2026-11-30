<template>
  <label class="font-sans text-base font-medium" :class="disabled ? 'text-text-disabled' : 'text-text-primary'" :for="htmlFor || undefined">
    <slot />
    <!-- 별표는 시각 표시일 뿐이다. 보조기기에는 입력 요소의 required / aria-required 로 알린다 -->
    <span v-if="required" aria-hidden="true" class="ml-0.5" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
  </label>
</template>

<script setup>
/**
 * 입력 요소의 이름표. AInput · ASelect · ATextarea 는 label prop 으로 같은 모양을 직접 그리므로,
 * 이 컴포넌트는 그 밖의 요소(체크박스 묶음, 커스텀 입력 등)에 이름표를 붙일 때 쓴다.
 */
defineProps({
  /* 연결할 입력 요소의 id */
  htmlFor: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  /* 참이면 내용 뒤에 필수 표시(별표)를 붙인다 */
  required: { type: Boolean, default: false }
})
</script>
