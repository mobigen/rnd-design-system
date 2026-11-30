<template>
  <div
    ref="root"
    class="flex flex-col gap-1.5 font-sans"
    :class="$attrs.class"
    :style="$attrs.style"
    @keydown.esc="onEscape"
    @focusout="onFocusout"
  >
    <!-- 라벨을 누르면 목록을 열지 않고 포커스만 준다 (네이티브 select 와 같은 동작) -->
    <label
      v-if="label"
      :id="labelId"
      :for="inputId"
      class="text-base font-medium"
      :class="disabled ? 'text-text-disabled' : 'text-text-primary'"
      @click.prevent="trigger?.focus()"
    >
      {{ label }}
      <!-- 별표는 시각 표시일 뿐이다. 보조기기에는 aria-required 로 전달된다 -->
      <span v-if="required" aria-hidden="true" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
    </label>
    <div class="relative flex items-center">
      <!-- 여러 개를 고를 때: 선택된 항목을 태그로 보여주는 필드. 태그가 많으면 줄이 늘어난다 -->
      <div
        v-if="multiple"
        ref="fieldEl"
        class="w-full flex flex-wrap items-center gap-1 pl-1.5 pr-8.5 py-0.5 rounded-md border box-border"
        :class="[
          minSizeClass,
          disabled ? 'bg-bg-disabled cursor-not-allowed' : 'bg-bg-surface cursor-text',
          error
            ? 'border-status-danger-text ring-2! ring-status-danger-bg'
            : 'border-border-default focus-within:border-focus-ring focus-within:ring-2! focus-within:ring-focus-ring-subtle'
        ]"
        @click="onFieldClick"
      >
        <span
          v-for="opt in selectedOptions"
          :key="optValue(opt)"
          class="inline-flex items-center gap-0.5 max-w-full h-6 pl-2 rounded-sm border border-border-default bg-bg-surface text-xs"
          :class="disabled ? 'pr-2 text-text-disabled' : 'pr-0.5 text-text-primary'"
        >
          <span class="min-w-0 truncate">{{ optLabel(opt) }}</span>
          <button
            v-if="!disabled"
            type="button"
            data-remove
            class="inline-flex items-center justify-center w-5 h-5 p-0 shrink-0 border-none bg-transparent rounded-sm text-icon-muted cursor-pointer hover:bg-bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
            :aria-label="`${optLabel(opt)} ${removeLabel}`"
            @click.stop="removeValue(opt)"
          >
            <X aria-hidden="true" :size="12" :stroke-width="2" />
          </button>
        </span>
        <!-- base.css 의 입력 포커스 테두리 규칙이 걸리지 않도록 안쪽 입력은 테두리를 아예 없앤다 (포커스 표시는 필드가 맡는다) -->
        <input
          v-if="searchable"
          ref="trigger"
          v-bind="{ ...triggerAttrs(), ...comboAttrs() }"
          type="text"
          role="combobox"
          aria-haspopup="listbox"
          aria-autocomplete="list"
          autocomplete="off"
          class="flex-1 min-w-16 h-6 px-1 border-0! bg-transparent text-text-primary outline-none placeholder:text-text-tertiary disabled:cursor-not-allowed"
          :value="query"
          :placeholder="hasValue ? '' : placeholder"
          @input="onSearchInput"
          @keydown="onSearchKeydown"
        />
        <button
          v-else
          ref="trigger"
          v-bind="{ ...triggerAttrs(), ...comboAttrs() }"
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          class="flex-1 min-w-8 h-6 px-1 border-none bg-transparent text-left text-text-tertiary outline-none truncate disabled:text-text-disabled disabled:cursor-not-allowed"
          @keydown.down.prevent="openList()"
          @keydown.up.prevent="openList()"
          @keydown.delete="onTriggerBackspace"
        >
          {{ hasValue ? '' : placeholder }}
        </button>
      </div>
      <!-- 검색이 켜지면 트리거가 입력이 된다: 닫혀 있을 때는 선택된 값을, 열려 있을 때는 검색어를 보여준다 -->
      <input
        v-else-if="searchable"
        ref="trigger"
        v-bind="triggerAttrs()"
        type="text"
        role="combobox"
        aria-haspopup="listbox"
        aria-autocomplete="list"
        autocomplete="off"
        class="w-full pl-2.5 pr-8.5 rounded-md border bg-bg-surface text-text-primary outline-none placeholder:text-text-tertiary disabled:bg-bg-disabled disabled:text-text-disabled disabled:cursor-not-allowed"
        :class="[
          sizeClass,
          error
            ? 'border-status-danger-text ring-2! ring-status-danger-bg'
            : 'border-border-default focus:border-focus-ring focus:ring-2! focus:ring-focus-ring-subtle'
        ]"
        :id="inputId"
        :value="open ? query : displayText"
        :placeholder="open && hasValue ? displayText : placeholder"
        :aria-label="ariaLabel || undefined"
        :aria-expanded="open"
        :aria-controls="open ? listId : undefined"
        :aria-invalid="error ? true : undefined"
        :aria-required="required || undefined"
        :aria-describedby="describedBy()"
        :disabled="disabled"
        @click="open || openList()"
        @input="onSearchInput"
        @keydown="onSearchKeydown"
      />
      <button
        v-else
        ref="trigger"
        v-bind="triggerAttrs()"
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        class="w-full pl-2.5 pr-8.5 rounded-md border bg-bg-surface text-left outline-none disabled:bg-bg-disabled disabled:text-text-disabled disabled:cursor-not-allowed"
        :class="[
          sizeClass,
          hasValue ? 'text-text-primary' : 'text-text-tertiary',
          error
            ? 'border-status-danger-text ring-2! ring-status-danger-bg'
            : 'border-border-default focus:border-focus-ring focus:ring-2! focus:ring-focus-ring-subtle'
        ]"
        :id="inputId"
        :aria-label="ariaLabel || undefined"
        :aria-labelledby="label ? `${labelId} ${inputId}` : undefined"
        :aria-expanded="open"
        :aria-controls="open ? listId : undefined"
        :aria-invalid="error ? true : undefined"
        :aria-required="required || undefined"
        :aria-describedby="describedBy()"
        :disabled="disabled"
        @click="toggle"
        @keydown.down.prevent="openList()"
        @keydown.up.prevent="openList()"
      >
        <span class="block truncate">{{ hasValue ? displayText : placeholder }}</span>
      </button>
      <ChevronDown
        aria-hidden="true"
        class="absolute right-2.5 pointer-events-none"
        :class="disabled ? 'text-icon-disabled' : 'text-icon-default'"
        :size="16"
        :stroke-width="2"
      />
      <!-- 폼 제출(name)과 브라우저의 필수 검증을 맡는 숨은 select. 화면과 보조기기에는 위 버튼만 보인다 -->
      <select
        class="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
        tabindex="-1"
        aria-hidden="true"
        :name="$attrs.name"
        :multiple="multiple || undefined"
        :disabled="disabled"
        :required="required || undefined"
        @focus="trigger?.focus()"
        @change="onNativeChange"
      >
        <option v-if="!multiple" value="" :selected="!hasValue"></option>
        <option v-for="opt in options" :key="optValue(opt)" :value="optValue(opt)" :disabled="optDisabled(opt)" :selected="isSelected(opt)">
          {{ optLabel(opt) }}
        </option>
      </select>
    </div>
    <span v-if="error" :id="errorId" class="text-xs text-status-danger-text">{{ error }}</span>
    <span v-else-if="hint" :id="hintId" class="text-xs text-text-tertiary">{{ hint }}</span>
    <!-- overflow 조상에 잘리지 않도록 body 로 내보낸다. 모달 안에서도 보이도록 모달과 같은 층에 둔다 -->
    <Teleport v-if="open" to="body">
      <div
        ref="list"
        class="rounded-sm border border-border-default bg-bg-surface shadow-elevation-2 box-border z-(--z-modal) flex flex-col overflow-hidden font-sans"
        :style="[floatingStyle, { width: listWidth }]"
        @keydown="onListKeydown"
        @keydown.esc="onEscape"
        @focusout="onFocusout"
      >
        <div
          :id="listId"
          ref="listbox"
          role="listbox"
          :aria-multiselectable="multiple || undefined"
          :aria-labelledby="label ? labelId : undefined"
          :aria-label="label ? undefined : ariaLabel || undefined"
          class="flex flex-col p-1 min-h-0 overflow-y-auto"
        >
          <button
            v-for="opt in filtered"
            :key="optValue(opt)"
            type="button"
            role="option"
            :aria-selected="isSelected(opt)"
            :disabled="optDisabled(opt)"
            class="flex items-center gap-2 px-2 py-1.5 shrink-0 border-none rounded-sm text-sm text-left"
            :class="
              optDisabled(opt)
                ? 'bg-transparent text-text-disabled cursor-not-allowed focus-visible:outline-none'
                : !multiple && isSelected(opt)
                  ? 'bg-bg-surface-selected text-text-primary font-medium cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring'
                  : 'bg-transparent text-text-primary cursor-pointer hover:bg-bg-surface-hover focus-visible:bg-bg-surface-hover focus-visible:outline-none'
            "
            @click="select(opt)"
          >
            <!-- 여러 개를 고를 때는 체크박스, 하나만 고를 때는 선택된 항목에 옅은 강조 배경을 깐다 -->
            <span
              v-if="multiple"
              aria-hidden="true"
              class="w-icon-sm h-icon-sm rounded-sm inline-flex items-center justify-center border shrink-0"
              :class="
                optDisabled(opt)
                  ? 'bg-bg-disabled border-border-disabled text-text-disabled'
                  : isSelected(opt)
                    ? 'bg-action-primary border-action-primary text-text-inverse'
                    : 'bg-bg-surface border-border-strong text-transparent'
              "
            >
              <Check v-if="isSelected(opt)" :size="11" :stroke-width="2.5" />
            </span>
            <span class="min-w-0 truncate">{{ optLabel(opt) }}</span>
          </button>
          <div v-if="filtered.length === 0" class="px-2 py-3 text-sm text-text-tertiary text-center" role="status">{{ emptyText }}</div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, useAttrs, useId, onMounted, onUnmounted } from 'vue'
import { Check, ChevronDown, X } from '@lucide/vue'
import { moveFocus } from './utils/focus.js'
import { useFloating } from './utils/floating.js'

/* class·style 은 루트에, name 은 숨은 select 에, 나머지 속성은 버튼에 붙도록 직접 나눠서 건넨다 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  /* multiple 이면 값의 배열, 아니면 문자열 */
  modelValue: { type: [String, Array], default: '' },
  /* 참이면 여러 개를 고를 수 있고 항목에 체크박스가 붙는다. 고른 뒤에도 목록이 닫히지 않는다 */
  multiple: { type: Boolean, default: false },
  /* 참이면 트리거에 바로 글자를 입력할 수 있고, 입력한 글자가 들어간 항목만 목록에 보인다 */
  searchable: { type: Boolean, default: false },
  /* 검색 결과가 없을 때의 문구 */
  emptyText: { type: String, default: '결과 없음' },
  /* 태그의 삭제 버튼 접근성 이름에 붙는 말 ("서울 삭제") */
  removeLabel: { type: String, default: '삭제' },
  label: { type: String, default: '' },
  /* label 없이 쓸 때의 접근성 이름 */
  ariaLabel: { type: String, default: '' },
  /* 지정하지 않으면 자동 생성된다 */
  id: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  options: {
    type: Array,
    default: () => []
    // string[] or [{ value, label, disabled }]
  },
  disabled: { type: Boolean, default: false },
  error: { type: String, default: '' },
  /* 오류가 없을 때 선택 아래에 보이는 도움말 */
  hint: { type: String, default: '' },
  /* 참이면 라벨 뒤에 별표를 붙이고 필수 입력으로 표시한다 */
  required: { type: Boolean, default: false },
  /* 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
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
/* 태그 필드는 줄이 늘어날 수 있어 높이 대신 최소 높이를 준다 */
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
const labelId = computed(() => `${inputId.value}-label`)
const errorId = computed(() => `${inputId.value}-error`)
const hintId = computed(() => `${inputId.value}-hint`)
const listId = computed(() => `${inputId.value}-list`)

/* attrs 는 반응형이 아니라서 computed 로 두면 갱신되지 않는다. 렌더링할 때마다 계산한다 */
function triggerAttrs() {
  const { class: _class, style: _style, name: _name, ...rest } = attrs
  return rest
}

/* 호출부가 넘긴 aria-describedby 를 지우지 않고 오류·도움말 id 를 덧붙인다 */
function describedBy() {
  const own = props.error ? errorId.value : props.hint ? hintId.value : ''
  return [attrs['aria-describedby'], own].filter(Boolean).join(' ') || undefined
}

function optValue(opt) {
  return typeof opt === 'string' ? opt : opt.value
}
function optLabel(opt) {
  return typeof opt === 'string' ? opt : opt.label
}
function optDisabled(opt) {
  return typeof opt === 'string' ? false : !!opt.disabled
}

function isSelected(opt) {
  const value = optValue(opt)
  return props.multiple ? Array.isArray(props.modelValue) && props.modelValue.includes(value) : value === props.modelValue
}
const selectedOptions = computed(() => props.options.filter(isSelected))
const hasValue = computed(() => selectedOptions.value.length > 0)
const displayText = computed(() => selectedOptions.value.map(optLabel).join(', '))

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!props.searchable || !q) return props.options
  return props.options.filter((o) => String(optLabel(o)).toLowerCase().includes(q))
})

const open = ref(false)
const root = ref(null)
const trigger = ref(null)
const fieldEl = ref(null)
/* 목록의 위치와 폭은 태그 필드가 있으면 필드를, 없으면 트리거를 기준으로 잡는다 */
const anchor = computed(() => fieldEl.value ?? trigger.value)
const list = ref(null)
const listbox = ref(null)
const listWidth = ref('auto')

defineExpose({ focus: () => trigger.value?.focus() })

const { style: floatingStyle, update: updatePosition } = useFloating(anchor, list, () => open.value, {
  placement: 'bottom-start',
  offset: 4
})

function syncWidth() {
  listWidth.value = anchor.value ? `${anchor.value.offsetWidth}px` : 'auto'
}

/* 열려 있는 동안 트리거 폭이 바뀌면(반응형 레이아웃) 목록 폭과 위치도 따라간다 */
let resizeObserver = null
watch(open, (value) => {
  /* 닫히면 검색어를 비워 다음에 열 때 전체 목록이 보이게 한다 */
  if (!value) query.value = ''
  resizeObserver?.disconnect()
  resizeObserver = null
  if (!value || typeof ResizeObserver === 'undefined' || !anchor.value) return
  resizeObserver = new ResizeObserver(() => {
    syncWidth()
    nextTick(updatePosition)
  })
  resizeObserver.observe(anchor.value)
})

/* 열리면 선택된 항목(없으면 첫 항목)으로 포커스를 옮겨 방향키로 바로 고를 수 있게 한다 */
async function openList() {
  if (props.disabled) return
  syncWidth()
  open.value = true
  await nextTick()
  /* 위치가 잡히기 전의 목록은 visibility: hidden 이라 포커스를 받지 못한다. 먼저 배치하고 그 결과가 그려진 뒤에 옮긴다 */
  updatePosition()
  await nextTick()
  /* 검색이 켜져 있으면 포커스를 입력에 그대로 둔다 (계속 입력할 수 있게) */
  if (props.searchable) return
  const target =
    list.value?.querySelector('[aria-selected=true]:not([disabled])') ?? list.value?.querySelector('[role=option]:not([disabled])')
  target?.focus()
}

const enabledOptions = () => [...(listbox.value?.querySelectorAll('[role=option]:not([disabled])') ?? [])]

function onSearchInput(e) {
  query.value = e.target.value
  if (!open.value) openList()
}
/* 검색 입력에서: ↓ 로 목록의 첫 항목으로, Enter 로 첫 항목 선택 */
async function onSearchKeydown(e) {
  if (e.key === 'Backspace' && !e.target.value) return onTriggerBackspace()
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    if (!open.value) await openList()
    if (e.key === 'ArrowDown') enabledOptions()[0]?.focus()
  } else if (e.key === 'Enter' && open.value) {
    e.preventDefault()
    enabledOptions()[0]?.click()
  }
}
function toggle() {
  if (open.value) open.value = false
  else openList()
}

function select(opt) {
  if (optDisabled(opt)) return
  if (props.multiple) {
    /* 고른 순서가 아니라 옵션 순서대로 값을 유지한다. 목록은 열어 둔다 */
    const next = props.options.filter((o) => (o === opt ? !isSelected(o) : isSelected(o))).map(optValue)
    emit('update:modelValue', next)
    return
  }
  emit('update:modelValue', optValue(opt))
  open.value = false
  trigger.value?.focus()
}

/* 태그 필드용 트리거에 공통으로 붙는 상태 속성 */
function comboAttrs() {
  return {
    id: inputId.value,
    'aria-label': props.ariaLabel || undefined,
    'aria-labelledby': props.label ? labelId.value : undefined,
    'aria-expanded': open.value,
    'aria-controls': open.value ? listId.value : undefined,
    'aria-invalid': props.error ? true : undefined,
    'aria-required': props.required || undefined,
    'aria-describedby': describedBy(),
    disabled: props.disabled
  }
}

/* 필드의 빈 곳을 눌러도 트리거를 누른 것처럼 동작한다. 태그의 삭제 버튼은 제외 */
function onFieldClick(e) {
  if (props.disabled || e.target.closest('[data-remove]')) return
  trigger.value?.focus()
  if (!props.searchable && open.value) open.value = false
  else if (!open.value) openList()
}

function removeValue(opt) {
  emit('update:modelValue', selectedOptions.value.filter((o) => o !== opt).map(optValue))
  trigger.value?.focus()
}
/* 입력이 비어 있을 때 Backspace 를 누르면 마지막 태그를 지운다 */
function onTriggerBackspace() {
  if (!props.multiple || !hasValue.value) return
  removeValue(selectedOptions.value[selectedOptions.value.length - 1])
}

function onNativeChange(e) {
  emit('update:modelValue', props.multiple ? Array.from(e.target.selectedOptions, (o) => o.value) : e.target.value)
}

function onEscape(e) {
  if (!open.value) return
  e.stopPropagation()
  open.value = false
  trigger.value?.focus()
}

/* 글자를 누르면 그 글자로 시작하는 다음 항목으로 이동한다 (네이티브 select 의 동작) */
function typeahead(key) {
  const items = [...(listbox.value?.querySelectorAll('[role=option]:not([disabled])') ?? [])]
  const from = items.indexOf(document.activeElement)
  const ordered = [...items.slice(from + 1), ...items.slice(0, from + 1)]
  ordered.find((el) => el.textContent.trim().toLowerCase().startsWith(key.toLowerCase()))?.focus()
}

function onListKeydown(e) {
  /* 목록은 body 끝에 있어 Tab 이 문서 끝으로 빠진다. 닫고 트리거로 되돌린 뒤 기본 동작에 맡기면 트리거의 앞뒤 요소로 이동한다 */
  if (e.key === 'Tab') {
    open.value = false
    trigger.value?.focus()
    return
  }
  if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    /* 검색이 있으면 글자는 검색 입력으로 보내고, 없으면 그 글자로 시작하는 항목으로 이동한다 */
    if (props.searchable) trigger.value?.focus()
    else typeahead(e.key)
    return
  }
  if (props.searchable && e.key === 'ArrowUp' && e.target === enabledOptions()[0]) {
    e.preventDefault()
    trigger.value?.focus()
    return
  }
  moveFocus(e, listbox.value, '[role=option]')
}

/* 목록이 루트 밖(body)에 있으므로 안쪽 판정에 목록도 포함한다 */
function isInside(target) {
  return !!(root.value?.contains(target) || list.value?.contains(target))
}

/* Tab 으로 포커스가 밖으로 나가면 닫는다. relatedTarget 이 없는 경우(창 전환, 일부 브라우저의 버튼 클릭)는 건드리지 않는다 */
function onFocusout(e) {
  if (open.value && e.relatedTarget && !isInside(e.relatedTarget)) open.value = false
}

function onClickOutside(e) {
  if (!isInside(e.target)) open.value = false
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => {
  document.removeEventListener('click', onClickOutside)
  resizeObserver?.disconnect()
})
</script>
