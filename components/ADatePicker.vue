<template>
  <div class="flex flex-col gap-1.5 font-sans" :class="$attrs.class" :style="$attrs.style">
    <label
      v-if="label"
      :id="labelId"
      :for="inputId"
      class="text-base font-medium"
      :class="disabled ? 'text-text-disabled' : 'text-text-primary'"
    >
      {{ label }}
      <span v-if="required" aria-hidden="true" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
    </label>
    <div ref="field" class="relative flex items-center">
      <!-- 값 표시와 달력 열기를 함께 맡는 버튼. 글자 입력 대신 달력에서 고르게 한다 -->
      <button
        ref="trigger"
        v-bind="triggerAttrs()"
        :id="inputId"
        type="button"
        aria-haspopup="dialog"
        :aria-expanded="open"
        :aria-label="label ? undefined : ariaLabel || undefined"
        :aria-labelledby="label ? `${labelId} ${inputId}` : undefined"
        :aria-describedby="describedBy()"
        :aria-invalid="error ? true : undefined"
        :aria-required="required || undefined"
        :disabled="disabled"
        class="w-full flex items-center gap-2 pl-2.5 rounded-md border box-border text-left cursor-pointer outline-none disabled:bg-bg-disabled disabled:text-text-disabled disabled:cursor-not-allowed"
        :class="[
          sizeClass,
          showClear ? 'pr-9' : 'pr-2.5',
          disabled ? '' : 'bg-bg-surface',
          error
            ? 'border-status-danger-text ring-2! ring-status-danger-bg'
            : 'border-border-default focus-visible:border-focus-ring! focus-visible:ring-2! focus-visible:ring-focus-ring-subtle',
          open && !error ? 'border-focus-ring! ring-2! ring-focus-ring-subtle' : ''
        ]"
        @click="toggle"
        @keydown.down.prevent="openCalendar"
      >
        <CalendarIcon
          aria-hidden="true"
          class="shrink-0"
          :class="disabled ? 'text-icon-disabled' : 'text-icon-default'"
          :size="16"
          :stroke-width="2"
        />
        <span class="min-w-0 flex-1 truncate" :class="hasValue ? (disabled ? '' : 'text-text-primary') : 'text-text-tertiary'">{{
          hasValue ? displayText : placeholder
        }}</span>
      </button>
      <button
        v-if="showClear"
        type="button"
        :aria-label="clearLabel"
        class="absolute right-1.5 inline-flex items-center justify-center w-6 h-6 p-0 border-none rounded-sm bg-transparent text-icon-muted cursor-pointer hover:bg-bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
        @click="clear"
      >
        <X aria-hidden="true" :size="14" :stroke-width="2" />
      </button>
    </div>
    <span v-if="error" :id="errorId" class="text-xs text-status-danger-text">{{ error }}</span>
    <span v-else-if="hint" :id="hintId" class="text-xs text-text-tertiary">{{ hint }}</span>

    <Teleport v-if="open" to="body">
      <div
        ref="panel"
        role="dialog"
        :aria-label="dialogLabel"
        class="z-(--z-modal)"
        :style="floatingStyle"
        @keydown.esc.stop="close(true)"
        @focusout="onFocusout"
      >
        <ACalendar
          :model-value="modelValue"
          :range="range"
          :start="draftStart"
          :end="draftEnd"
          :min="min"
          :max="max"
          :locale="locale"
          @update:model-value="onPickSingle"
          @update:start="onPickStart"
          @update:end="onPickEnd"
        />
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, useAttrs, useId, onBeforeUnmount, watch } from 'vue'
import { Calendar as CalendarIcon, X } from '@lucide/vue'
import ACalendar from './ACalendar.vue'
import { useFloating } from './utils/floating.js'
import { pushLayer, popLayer, isTopLayer } from './utils/focus.js'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  /* 하나의 날짜 */
  modelValue: { type: Date, default: null },
  /* 켜면 시작일과 종료일을 고른다 (v-model:start, v-model:end) */
  range: { type: Boolean, default: false },
  start: { type: Date, default: null },
  end: { type: Date, default: null },
  min: { type: Date, default: null },
  max: { type: Date, default: null },
  label: { type: String, default: '' },
  ariaLabel: { type: String, default: '' },
  id: { type: String, default: '' },
  placeholder: { type: String, default: '날짜 선택' },
  disabled: { type: Boolean, default: false },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  required: { type: Boolean, default: false },
  /* 참이면 값이 있을 때 지우기 버튼을 보인다 */
  clearable: { type: Boolean, default: false },
  clearLabel: { type: String, default: '날짜 지우기' },
  /* 날짜를 글자로 바꾸는 함수. 기본은 2026-11-27 형식 */
  format: { type: Function, default: null },
  /* 달력의 월·요일 이름에 쓸 언어 코드. ACalendar 의 locale 로 그대로 넘긴다 */
  locale: { type: String, default: '' },
  size: {
    type: String,
    default: 'xl',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  }
})

const emit = defineEmits(['update:modelValue', 'update:start', 'update:end'])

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
const labelId = computed(() => `${inputId.value}-label`)
const errorId = computed(() => `${inputId.value}-error`)
const hintId = computed(() => `${inputId.value}-hint`)

function triggerAttrs() {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
}
function describedBy() {
  const own = props.error ? errorId.value : props.hint ? hintId.value : ''
  return [attrs['aria-describedby'], own].filter(Boolean).join(' ') || undefined
}

const pad = (n) => String(n).padStart(2, '0')
function formatDate(date) {
  if (!date) return ''
  if (props.format) return props.format(date)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

const hasValue = computed(() => (props.range ? !!props.start : !!props.modelValue))
const displayText = computed(() => {
  if (!props.range) return formatDate(props.modelValue)
  return `${formatDate(props.start)} ~ ${props.end ? formatDate(props.end) : ''}`
})
const showClear = computed(() => props.clearable && hasValue.value && !props.disabled)
const dialogLabel = computed(() => (props.range ? '기간 선택' : '날짜 선택'))

/* 기간은 두 번 눌러야 완성되므로, 완성되기 전까지는 안에서만 들고 있다가 종료일을 고르면 한 번에 내보낸다 */
const draftStart = ref(null)
const draftEnd = ref(null)

const open = ref(false)
const field = ref(null)
const trigger = ref(null)
const panel = ref(null)
const { style: floatingStyle } = useFloating(field, panel, () => open.value, { placement: 'bottom-start', offset: 4 })

let layer = null
function openCalendar() {
  if (props.disabled || open.value) return
  draftStart.value = props.start
  draftEnd.value = props.end
  open.value = true
}
function close(returnFocus = false) {
  if (!open.value) return
  open.value = false
  if (returnFocus) trigger.value?.focus()
}
function toggle() {
  if (open.value) close()
  else openCalendar()
}

function onPickSingle(date) {
  emit('update:modelValue', date)
  close(true)
}
function onPickStart(date) {
  draftStart.value = date
}
function onPickEnd(date) {
  draftEnd.value = date
  if (!date) return
  emit('update:start', draftStart.value)
  emit('update:end', date)
  close(true)
}
function clear() {
  if (props.range) {
    emit('update:start', null)
    emit('update:end', null)
  } else emit('update:modelValue', null)
  trigger.value?.focus()
}

/* 달력 밖을 누르거나 포커스가 밖으로 나가면 닫는다 */
function onDocMousedown(e) {
  if (field.value?.contains(e.target) || panel.value?.contains(e.target)) return
  close()
}
function onFocusout(e) {
  const next = e.relatedTarget
  if (!next || field.value?.contains(next) || panel.value?.contains(next)) return
  close()
}
function onDocKeydown(e) {
  if (e.key === 'Escape' && isTopLayer(layer)) close(true)
}

watch(open, (value) => {
  if (value) {
    layer = pushLayer()
    document.addEventListener('mousedown', onDocMousedown)
    document.addEventListener('keydown', onDocKeydown)
    /* 열리면 선택된 날짜(없으면 오늘)로 포커스를 옮긴다. 위치 계산 전에는 패널이 숨겨져 있어 한 프레임 뒤에 옮긴다 */
    nextTick(() => requestAnimationFrame(() => panel.value?.querySelector('[data-day][tabindex="0"]')?.focus()))
  } else unbind()
})
function unbind() {
  if (!layer) return
  popLayer(layer)
  layer = null
  document.removeEventListener('mousedown', onDocMousedown)
  document.removeEventListener('keydown', onDocKeydown)
}
onBeforeUnmount(unbind)

defineExpose({ focus: () => trigger.value?.focus(), open: openCalendar, close })
</script>
