<template>
  <label
    class="flex items-center gap-2 font-sans text-base"
    :class="disabled ? 'cursor-not-allowed text-text-disabled' : 'cursor-pointer text-text-primary'"
  >
    <!-- 트랙을 실제 버튼으로 둔다 — 키보드 포커스·Space/Enter 전환이 되고, label 안에 있어 라벨 문구를 눌러도 전환된다 -->
    <button
      type="button"
      role="switch"
      :aria-checked="modelValue"
      :disabled="disabled"
      class="relative inline-block w-9 h-5 p-0 border-none rounded-full transition-[background] duration-(--duration-fast) ease-standard shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      :class="disabled ? 'bg-bg-disabled' : modelValue ? 'bg-action-primary' : 'bg-bg-control-off'"
      @click="$emit('update:modelValue', !modelValue)"
    >
      <span
        aria-hidden="true"
        class="absolute top-0.5 w-4 h-4 rounded-full bg-bg-surface shadow-elevation-1 transition-[left] duration-(--duration-fast) ease-standard"
        :class="modelValue ? 'left-4.5' : 'left-0.5'"
      />
    </button>
    <!-- 버튼은 form 값으로 제출되지 않으므로 숨은 input 에 값을 싣는다. 네이티브 checkbox 처럼 켜졌을 때만(비활성 제외) 싣고,
         offValue 를 준 경우에만 꺼졌을 때도 싣는다 -->
    <input
      v-if="name && !disabled && (modelValue || offValue !== undefined)"
      type="hidden"
      :name="name"
      :value="modelValue ? value : offValue"
    />
    <slot />
  </label>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /* form 으로 제출할 때의 필드 이름. 비어 있으면 제출용 input 을 만들지 않는다 */
  name: { type: String, default: '' },
  /* 켜졌을 때 제출되는 값 */
  value: { type: String, default: 'on' },
  /* 꺼졌을 때 제출되는 값. 지정하지 않으면 꺼졌을 때는 아무 값도 제출하지 않는다 */
  offValue: { type: String, default: undefined }
})

defineEmits(['update:modelValue'])
</script>
