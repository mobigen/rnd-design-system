<template>
  <div class="flex flex-col gap-1.5 font-sans" :class="$attrs.class" :style="$attrs.style">
    <label v-if="label" :for="inputId" class="text-base font-medium" :class="disabled ? 'text-text-disabled' : 'text-text-primary'">
      {{ label }}
      <!-- 별표는 시각 표시일 뿐이다. 보조기기에는 입력 요소의 required 속성으로 전달된다 -->
      <span v-if="required" aria-hidden="true" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
    </label>
    <textarea
      ref="inputEl"
      v-bind="inputAttrs()"
      class="min-h-17.5 px-2.5 py-2 rounded-md border font-sans text-base text-text-primary bg-bg-surface box-border outline-none disabled:bg-bg-disabled disabled:text-text-disabled disabled:cursor-not-allowed disabled:border-border-default"
      :class="
        error
          ? 'border-status-danger-text ring-2! ring-status-danger-bg'
          : 'border-border-default focus:border-focus-ring focus:ring-2! focus:ring-focus-ring-subtle'
      "
      :id="inputId"
      :rows="rows"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="describedBy()"
      :aria-label="ariaLabel || undefined"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required || undefined"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <!-- 글자 수 제한(maxlength)이 있으면 오른쪽 끝에 현재 글자 수를 함께 보여준다 -->
    <div v-if="error || hint || maxLength()" class="flex items-start gap-3">
      <span v-if="error" :id="errorId" class="text-xs text-status-danger-text">{{ error }}</span>
      <span v-else-if="hint" :id="hintId" class="text-xs text-text-tertiary">{{ hint }}</span>
      <span
        v-if="maxLength()"
        class="ml-auto shrink-0 text-xs tabular-nums"
        :class="disabled ? 'text-text-disabled' : 'text-text-tertiary'"
      >
        {{ modelValue.length }}/{{ maxLength() }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, useAttrs, useId } from 'vue'

/* name·maxlength 같은 속성이 루트 div 가 아니라 실제 textarea 에 붙도록 직접 나눠서 건넨다 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  /* label 없이 쓸 때의 접근성 이름 */
  ariaLabel: { type: String, default: '' },
  /* 지정하지 않으면 자동 생성된다 */
  id: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  error: { type: String, default: '' },
  /* 오류가 없을 때 입력 아래에 보이는 도움말 */
  hint: { type: String, default: '' },
  /* 참이면 라벨 뒤에 별표를 붙이고 입력 요소에 required 를 건다 */
  required: { type: Boolean, default: false },
  /* 지정하지 않으면 브라우저 기본 줄 수를 쓴다 */
  rows: { type: [Number, String], default: undefined }
})

defineEmits(['update:modelValue'])

const attrs = useAttrs()
const autoId = useId()
const inputId = computed(() => props.id || autoId)
const errorId = computed(() => `${inputId.value}-error`)
const hintId = computed(() => `${inputId.value}-hint`)

/* attrs 는 반응형이 아니라서 computed 로 두면 갱신되지 않는다. 렌더링할 때마다 계산한다 */
function inputAttrs() {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
}

/* maxlength 속성이 양수일 때만 글자 수를 표시한다. 세는 기준은 브라우저의 maxlength 와 같은 문자열 길이다 */
function maxLength() {
  const n = Number(attrs.maxlength)
  return Number.isInteger(n) && n > 0 ? n : 0
}

/* 호출부가 넘긴 aria-describedby 를 지우지 않고 오류·도움말 id 를 덧붙인다 */
function describedBy() {
  const own = props.error ? errorId.value : props.hint ? hintId.value : ''
  return [attrs['aria-describedby'], own].filter(Boolean).join(' ') || undefined
}

const inputEl = ref(null)
defineExpose({ focus: () => inputEl.value?.focus() })
</script>
