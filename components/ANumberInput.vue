<template>
  <div class="flex flex-col gap-1.5 font-sans" :class="$attrs.class" :style="$attrs.style">
    <label v-if="label" :for="inputId" class="text-base font-medium" :class="disabled ? 'text-text-disabled' : 'text-text-primary'">
      {{ label }}
      <span v-if="required" aria-hidden="true" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
    </label>
    <div
      class="flex items-stretch rounded-md border box-border overflow-hidden"
      :class="[
        sizeClass,
        disabled ? 'bg-bg-disabled' : 'bg-bg-surface',
        error
          ? 'border-status-danger-text ring-2 ring-status-danger-bg'
          : 'border-border-default focus-within:border-focus-ring focus-within:ring-2 focus-within:ring-focus-ring-subtle'
      ]"
    >
      <!-- 숫자 칸에 role="spinbutton" 을 주고, 화살표 키로 step 만큼 올리고 내린다. 증감 버튼은 마우스용이라 Tab 순서에서 뺀다 -->
      <input
        ref="inputEl"
        v-bind="inputAttrs()"
        :id="inputId"
        type="text"
        inputmode="decimal"
        role="spinbutton"
        autocomplete="off"
        :aria-label="ariaLabel || undefined"
        :aria-valuenow="modelValue ?? undefined"
        :aria-valuemin="min ?? undefined"
        :aria-valuemax="max ?? undefined"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="describedBy()"
        :aria-required="required || undefined"
        :placeholder="placeholder"
        :disabled="disabled"
        :value="draft"
        class="min-w-0 flex-1 px-2.5 border-0! bg-transparent text-text-primary tabular-nums outline-none placeholder:text-text-tertiary disabled:text-text-disabled disabled:cursor-not-allowed"
        :class="align === 'right' ? 'text-right' : ''"
        @input="draft = $event.target.value"
        @blur="commit"
        @keydown.enter="commit"
        @keydown.up.prevent="stepBy(1)"
        @keydown.down.prevent="stepBy(-1)"
      />
      <span v-if="unit" class="flex items-center pr-2.5 text-text-tertiary" :class="disabled ? 'text-text-disabled' : ''">{{ unit }}</span>
      <div class="flex flex-col border-l border-border-default">
        <button
          type="button"
          tabindex="-1"
          :aria-label="incrementLabel"
          :disabled="disabled || atMax"
          class="flex-1 w-7 p-0 inline-flex items-center justify-center border-none bg-transparent text-icon-default cursor-pointer hover:bg-bg-surface-hover disabled:text-icon-disabled disabled:cursor-not-allowed disabled:hover:bg-transparent"
          @mousedown.prevent
          @click="stepBy(1)"
        >
          <ChevronUp aria-hidden="true" :size="12" :stroke-width="2" />
        </button>
        <span aria-hidden="true" class="h-px bg-border-default" />
        <button
          type="button"
          tabindex="-1"
          :aria-label="decrementLabel"
          :disabled="disabled || atMin"
          class="flex-1 w-7 p-0 inline-flex items-center justify-center border-none bg-transparent text-icon-default cursor-pointer hover:bg-bg-surface-hover disabled:text-icon-disabled disabled:cursor-not-allowed disabled:hover:bg-transparent"
          @mousedown.prevent
          @click="stepBy(-1)"
        >
          <ChevronDown aria-hidden="true" :size="12" :stroke-width="2" />
        </button>
      </div>
    </div>
    <span v-if="error" :id="errorId" class="text-xs text-status-danger-text">{{ error }}</span>
    <span v-else-if="hint" :id="hintId" class="text-xs text-text-tertiary">{{ hint }}</span>
  </div>
</template>

<script setup>
import { computed, ref, useAttrs, useId, watch } from 'vue'
import { ChevronDown, ChevronUp } from '@lucide/vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  /* 비어 있으면 null */
  modelValue: { type: Number, default: null },
  min: { type: Number, default: null },
  max: { type: Number, default: null },
  step: { type: Number, default: 1 },
  /* 소수점 아래 자릿수. 지정하면 그 자리에서 반올림한다 */
  precision: { type: Number, default: null },
  /* 숫자 뒤에 붙는 단위 (예: %, 건, MB) */
  unit: { type: String, default: '' },
  align: {
    type: String,
    default: 'left',
    validator: (v) => ['left', 'right'].includes(v)
  },
  label: { type: String, default: '' },
  ariaLabel: { type: String, default: '' },
  id: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  incrementLabel: { type: String, default: '늘리기' },
  decrementLabel: { type: String, default: '줄이기' },
  size: {
    type: String,
    default: 'xl',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  }
})

const emit = defineEmits(['update:modelValue'])

const SIZE_CLASS = {
  sm: 'h-control-sm text-sm',
  md: 'h-control-md text-sm',
  lg: 'h-control-lg text-base',
  xl: 'h-control-xl text-base'
}
const sizeClass = computed(() => SIZE_CLASS[props.size] || SIZE_CLASS.xl)

const attrs = useAttrs()
const autoId = useId()
const inputId = computed(() => props.id || autoId)
const errorId = computed(() => `${inputId.value}-error`)
const hintId = computed(() => `${inputId.value}-hint`)
function inputAttrs() {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
}
function describedBy() {
  const own = props.error ? errorId.value : props.hint ? hintId.value : ''
  return [attrs['aria-describedby'], own].filter(Boolean).join(' ') || undefined
}

const toText = (n) => (n == null ? '' : props.precision != null ? n.toFixed(props.precision) : String(n))
/* 입력 중인 글자. 포커스가 빠지거나 Enter 를 누를 때 숫자로 바꿔 내보낸다 */
const draft = ref(toText(props.modelValue))
watch(
  () => props.modelValue,
  (v) => (draft.value = toText(v))
)

const atMin = computed(() => props.min != null && props.modelValue != null && props.modelValue <= props.min)
const atMax = computed(() => props.max != null && props.modelValue != null && props.modelValue >= props.max)

function normalize(n) {
  let v = n
  if (props.min != null) v = Math.max(props.min, v)
  if (props.max != null) v = Math.min(props.max, v)
  if (props.precision != null) v = Number(v.toFixed(props.precision))
  return v
}

function commit() {
  const text = draft.value.replace(/,/g, '').trim()
  if (text === '') {
    emit('update:modelValue', null)
    return
  }
  const n = Number(text)
  if (Number.isNaN(n)) {
    /* 숫자가 아니면 이전 값으로 되돌린다 */
    draft.value = toText(props.modelValue)
    return
  }
  const v = normalize(n)
  draft.value = toText(v)
  if (v !== props.modelValue) emit('update:modelValue', v)
}

function stepBy(dir) {
  if (props.disabled) return
  const base = props.modelValue ?? props.min ?? 0
  /* 0.1 + 0.2 같은 부동소수점 오차가 보이지 않게 step 의 자릿수에 맞춰 반올림한다 */
  const digits = (String(props.step).split('.')[1] || '').length
  const next = Number((base + dir * props.step).toFixed(Math.max(digits, props.precision ?? 0)))
  const v = normalize(props.modelValue == null ? base : next)
  draft.value = toText(v)
  emit('update:modelValue', v)
}

const inputEl = ref(null)
defineExpose({ focus: () => inputEl.value?.focus() })
</script>
