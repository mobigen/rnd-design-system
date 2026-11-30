<template>
  <div class="flex flex-col gap-1.5 font-sans">
    <label
      v-if="label"
      :id="labelId"
      :for="fieldId"
      class="text-base font-medium"
      :class="disabled ? 'text-text-disabled' : 'text-text-primary'"
    >
      {{ label }}
      <!-- 별표는 시각 표시일 뿐이다. 보조기기에는 슬롯의 required 로 입력 요소에 알린다 -->
      <span v-if="required" aria-hidden="true" class="ml-0.5" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
    </label>
    <!-- 슬롯에 id 와 aria 속성을 건네 입력 요소에 그대로 붙이게 한다 -->
    <slot
      :id="fieldId"
      :label-id="labelId"
      :described-by="describedBy"
      :invalid="!!error"
      :required="required"
      :disabled="disabled"
      :attrs="fieldAttrs"
    />
    <span v-if="error" :id="messageId" class="text-xs text-status-danger-text">{{ error }}</span>
    <span v-else-if="hint" :id="messageId" class="text-xs text-text-tertiary">{{ hint }}</span>
  </div>
</template>

<script setup>
/**
 * 라벨, 입력 요소, 도움말, 오류 메시지를 한 묶음으로 그린다.
 * AInput · ASelect · ATextarea 처럼 label prop 이 있는 컴포넌트는 그대로 쓰고,
 * 체크박스 묶음이나 직접 만든 입력처럼 라벨과 메시지를 따로 붙여야 하는 요소에 쓴다.
 */
import { computed, useId } from 'vue'

const props = defineProps({
  label: { type: String, default: '' },
  /* 입력 요소에 붙일 id. 지정하지 않으면 자동 생성된다 */
  id: { type: String, default: '' },
  hint: { type: String, default: '' },
  /* 값이 있으면 도움말 대신 빨간 글자로 보이고 슬롯의 invalid 가 참이 된다 */
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false }
})

const autoId = useId()
const fieldId = computed(() => props.id || autoId)
const labelId = computed(() => `${fieldId.value}-label`)
const messageId = computed(() => `${fieldId.value}-message`)
const describedBy = computed(() => (props.error || props.hint ? messageId.value : undefined))

/* v-bind 로 한 번에 붙일 수 있게 묶은 속성 */
const fieldAttrs = computed(() => ({
  id: fieldId.value,
  'aria-describedby': describedBy.value,
  'aria-invalid': props.error ? true : undefined,
  'aria-required': props.required || undefined
}))
</script>
