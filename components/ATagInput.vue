<template>
  <div class="flex flex-col gap-1.5 font-sans" :class="$attrs.class" :style="$attrs.style">
    <label v-if="label" :for="inputId" class="text-base font-medium" :class="disabled ? 'text-text-disabled' : 'text-text-primary'">
      {{ label }}
      <span v-if="required" aria-hidden="true" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
    </label>
    <!-- 태그와 입력칸을 한 필드에 담는다. 빈 곳을 누르면 입력칸으로 포커스가 간다 -->
    <div
      class="w-full flex flex-wrap items-center gap-1 pl-1.5 pr-2.5 py-0.5 rounded-md border box-border"
      :class="[
        minSizeClass,
        disabled ? 'bg-bg-disabled cursor-not-allowed' : 'bg-bg-surface cursor-text',
        error
          ? 'border-status-danger-text ring-2 ring-status-danger-bg'
          : 'border-border-default focus-within:border-focus-ring focus-within:ring-2 focus-within:ring-focus-ring-subtle'
      ]"
      @click="inputEl?.focus()"
    >
      <span
        v-for="(tag, i) in modelValue"
        :key="tagKeys[i]"
        class="inline-flex items-center gap-0.5 max-w-full h-6 pl-2 rounded-sm text-xs font-medium"
        :class="disabled ? 'pr-2 bg-bg-surface-hover text-text-disabled' : 'pr-0.5 bg-tone-blue-bg text-tone-blue-text'"
      >
        <span class="min-w-0 truncate">{{ tag }}</span>
        <button
          v-if="!disabled"
          type="button"
          class="inline-flex items-center justify-center w-5 h-5 p-0 shrink-0 border-none bg-transparent rounded-sm text-tone-blue-text opacity-70 cursor-pointer hover:opacity-100 hover:bg-bg-surface focus-visible:outline-2 focus-visible:outline-focus-ring"
          :aria-label="`${tag} ${removeLabel}`"
          @click.stop="removeAt(i)"
        >
          <X aria-hidden="true" :size="12" :stroke-width="2" />
        </button>
      </span>
      <input
        ref="inputEl"
        v-bind="inputAttrs()"
        :id="inputId"
        type="text"
        autocomplete="off"
        :aria-label="ariaLabel || undefined"
        :aria-describedby="describedBy()"
        :aria-invalid="error ? true : undefined"
        :aria-required="required || undefined"
        :placeholder="modelValue.length ? '' : placeholder"
        :disabled="disabled"
        :readonly="isFull && !draft"
        :value="draft"
        class="flex-1 min-w-20 h-6 px-1 border-0! bg-transparent text-text-primary outline-none placeholder:text-text-tertiary disabled:cursor-not-allowed"
        @input="onInput"
        @keydown="onKeydown"
        @blur="addDraft"
        @paste="onPaste"
      />
    </div>
    <span v-if="error" :id="errorId" class="text-xs text-status-danger-text">{{ error }}</span>
    <span v-else-if="hint || maxTags" :id="hintId" class="text-xs text-text-tertiary">
      {{ hint }}<template v-if="maxTags"> {{ hint ? '·' : '' }} {{ modelValue.length }}/{{ maxTags }}</template>
    </span>
    <!-- 태그를 더하고 지울 때마다 결과를 보조기기에 알린다 -->
    <span class="sr-only" aria-live="polite">{{ announcement }}</span>
  </div>
</template>

<script setup>
import { computed, ref, useAttrs, useId } from 'vue'
import { X } from '@lucide/vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  /* 0 이면 제한하지 않는다. 다 차면 입력칸이 읽기 전용으로 바뀐다 */
  maxTags: { type: Number, default: 0 },
  /* 입력하면 태그로 끊는 글자. Enter 는 항상 끊는다 */
  separators: { type: Array, default: () => [','] },
  /* 참이면 같은 태그를 여러 번 넣을 수 있다 */
  allowDuplicates: { type: Boolean, default: false },
  label: { type: String, default: '' },
  ariaLabel: { type: String, default: '' },
  id: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  removeLabel: { type: String, default: '삭제' },
  /* maxTags 만큼 차서 더 넣을 수 없을 때 보조기기에 알리는 글 */
  maxReachedLabel: { type: String, default: '최대 개수에 도달해 더 추가할 수 없음' },
  size: {
    type: String,
    default: 'xl',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  }
})

const emit = defineEmits(['update:modelValue'])

const MIN_SIZE_CLASS = {
  sm: 'min-h-control-sm text-sm',
  md: 'min-h-control-md text-sm',
  lg: 'min-h-control-lg text-base',
  xl: 'min-h-control-xl text-base'
}
const minSizeClass = computed(() => MIN_SIZE_CLASS[props.size] || MIN_SIZE_CLASS.xl)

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
  const own = props.error ? errorId.value : props.hint || props.maxTags ? hintId.value : ''
  return [attrs['aria-describedby'], own].filter(Boolean).join(' ') || undefined
}

const inputEl = ref(null)
const draft = ref('')
const announcement = ref('')

/* disabled 로 바꾸면 포커스가 빠져 Backspace 로 지울 수 없으므로 읽기 전용으로 막는다.
   입력 중이던 글이 남아 있으면 고치거나 지울 수 있게 그때는 막지 않는다 */
const isFull = computed(() => props.maxTags > 0 && props.modelValue.length >= props.maxTags)

/* allowDuplicates 로 같은 글이 여러 번 들어와도 key 가 겹치지 않게, 같은 글이 몇 번째로 나왔는지를 붙인다 */
const tagKeys = computed(() => {
  const seen = new Map()
  return props.modelValue.map((tag) => {
    const n = seen.get(tag) ?? 0
    seen.set(tag, n + 1)
    return `${tag}\u0000${n}`
  })
})

function addTags(texts) {
  const next = [...props.modelValue]
  const added = []
  for (const raw of texts) {
    const tag = raw.trim()
    if (!tag) continue
    if (props.maxTags && next.length >= props.maxTags) break
    if (!props.allowDuplicates && next.includes(tag)) continue
    next.push(tag)
    added.push(tag)
  }
  if (added.length) {
    emit('update:modelValue', next)
    const full = props.maxTags && next.length >= props.maxTags
    announcement.value = `${added.join(', ')} 추가됨${full ? `. ${props.maxReachedLabel}` : ''}`
  }
}

function addDraft() {
  if (!draft.value.trim()) return
  addTags([draft.value])
  draft.value = ''
}

function splitBySeparators(text) {
  const parts = [text]
  return props.separators.reduce((acc, sep) => acc.flatMap((p) => p.split(sep)), parts)
}

function onInput(e) {
  const value = e.target.value
  if (props.separators.some((sep) => value.includes(sep))) {
    const parts = splitBySeparators(value)
    /* 마지막 조각은 아직 입력 중인 글자로 남긴다 */
    draft.value = parts.pop()
    addTags(parts)
    e.target.value = draft.value
  } else draft.value = value
}

function onPaste(e) {
  const text = e.clipboardData?.getData('text') ?? ''
  if (!/[\n,]/.test(text) && !props.separators.some((sep) => text.includes(sep))) return
  e.preventDefault()
  addTags(splitBySeparators(text.replace(/\r?\n/g, props.separators[0] ?? ',')))
}

function onKeydown(e) {
  if (e.isComposing) return
  if (e.key === 'Enter') {
    e.preventDefault()
    addDraft()
  } else if (e.key === 'Backspace' && !draft.value && props.modelValue.length) {
    removeAt(props.modelValue.length - 1)
  }
}

function removeAt(index) {
  const tag = props.modelValue[index]
  emit(
    'update:modelValue',
    props.modelValue.filter((_, i) => i !== index)
  )
  announcement.value = `${tag} 삭제됨`
  inputEl.value?.focus()
}

defineExpose({ focus: () => inputEl.value?.focus() })
</script>
