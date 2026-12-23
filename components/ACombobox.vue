<template>
  <div ref="root" class="relative inline-flex font-sans" @keydown.esc="onEscape" @focusout="onFocusout">
    <button
      ref="trigger"
      type="button"
      aria-haspopup="listbox"
      :aria-label="ariaLabel || undefined"
      :aria-expanded="open"
      :aria-controls="open ? listId : undefined"
      class="px-3 rounded-sm border border-border-default bg-bg-surface text-sm text-text-primary flex items-center gap-3 box-border outline-none focus-visible:border-focus-ring focus-visible:ring-2! focus-visible:ring-focus-ring-subtle disabled:bg-bg-disabled disabled:text-text-disabled disabled:cursor-not-allowed"
      :class="sizeClass"
      :style="{ width }"
      :disabled="disabled"
      @click="toggle"
      @keydown.down.prevent="openList"
      @keydown.up.prevent="openList"
    >
      <span class="flex-1 min-w-0 truncate text-left" :class="selected || disabled ? '' : 'text-text-tertiary'">
        {{ selected ? optLabel(selected) : placeholder }}
      </span>
      <ChevronDown aria-hidden="true" class="shrink-0" :class="disabled ? 'text-icon-disabled' : 'text-icon-default'" :size="16" />
    </button>
    <!-- overflow 조상에 잘리지 않도록 body 로 내보낸다. 모달 안에서도 보이도록 모달과 같은 층에 둔다 -->
    <Teleport v-if="open" to="body">
      <div
        :id="listId"
        ref="list"
        role="listbox"
        class="rounded-sm border border-border-default bg-bg-surface shadow-elevation-2 p-1 box-border z-(--z-modal) flex flex-col overflow-y-auto font-sans"
        :style="[floatingStyle, { width: listWidth }]"
        @keydown="onListKeydown"
        @keydown.esc="onEscape"
        @focusout="onFocusout"
      >
        <button
          v-for="opt in options"
          :key="optValue(opt)"
          type="button"
          role="option"
          :aria-selected="optValue(opt) === modelValue"
          :disabled="optDisabled(opt)"
          class="flex items-center px-2 py-1.5 shrink-0 border-none rounded-sm text-sm text-left"
          :class="
            optDisabled(opt)
              ? 'bg-transparent text-text-disabled cursor-not-allowed focus-visible:outline-none'
              : optValue(opt) === modelValue
                ? 'bg-bg-surface-selected text-text-primary font-medium cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring'
                : 'bg-transparent text-text-primary cursor-pointer hover:bg-bg-surface-hover focus-visible:bg-bg-surface-hover focus-visible:outline-none'
          "
          @click="select(opt)"
        >
          {{ optLabel(opt) }}
        </button>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, useId, onMounted, onUnmounted } from 'vue'
import { ChevronDown } from '@lucide/vue'
import { moveFocus } from './utils/focus.js'
import { useFloating } from './utils/floating.js'

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: {
    type: Array,
    required: true
    // string[] or [{ value, label, disabled }]
  },
  placeholder: { type: String, default: '선택하세요' },
  disabled: { type: Boolean, default: false },
  /* 트리거 너비(CSS 값). 목록은 트리거 너비를 따른다 */
  width: { type: String, default: '200px' },
  ariaLabel: { type: String, default: '' },
  /* 트리거 높이. 목록 위 도구 줄에서 AInput, AButton 의 같은 size 와 높이를 맞춘다. 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size: {
    type: String,
    default: 'xl',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  }
})

const emit = defineEmits(['update:modelValue'])

/* 글자는 모든 크기에서 text-sm 이다. 원래 xl 트리거가 text-sm 이었고 목록 항목도 text-sm 이라 맞춘다 */
const SIZE = {
  sm: 'h-control-sm',
  md: 'h-control-md',
  lg: 'h-control-lg',
  xl: 'h-control-xl'
}
const sizeClass = computed(() => SIZE[props.size] || SIZE.xl)

const open = ref(false)
const root = ref(null)
const trigger = ref(null)
const list = ref(null)
const listId = useId()
const listWidth = ref('auto')

const { style: floatingStyle, update: updatePosition } = useFloating(trigger, list, () => open.value, {
  placement: 'bottom-start',
  offset: 4
})

function optValue(opt) {
  return opt !== null && typeof opt === 'object' ? opt.value : opt
}
function optLabel(opt) {
  return opt !== null && typeof opt === 'object' ? opt.label : opt
}
function optDisabled(opt) {
  return opt !== null && typeof opt === 'object' && !!opt.disabled
}

const selected = computed(() => props.options.find((o) => optValue(o) === props.modelValue))

function syncWidth() {
  listWidth.value = trigger.value ? `${trigger.value.offsetWidth}px` : 'auto'
}

/* 열려 있는 동안 트리거 폭이 바뀌면(반응형 레이아웃, width 변경) 목록 폭과 위치도 따라간다 */
let resizeObserver = null
watch(open, (value) => {
  resizeObserver?.disconnect()
  resizeObserver = null
  if (!value || typeof ResizeObserver === 'undefined' || !trigger.value) return
  resizeObserver = new ResizeObserver(() => {
    syncWidth()
    nextTick(updatePosition)
  })
  resizeObserver.observe(trigger.value)
})

/* 열리면 선택된 항목(없으면 첫 항목)으로 포커스를 옮겨 방향키로 바로 고를 수 있게 한다 */
async function openList() {
  syncWidth()
  open.value = true
  await nextTick()
  /* 위치가 잡히기 전의 목록은 visibility: hidden 이라 포커스를 받지 못한다. 먼저 배치하고 그 결과가 그려진 뒤에 옮긴다 */
  updatePosition()
  await nextTick()
  const target =
    list.value?.querySelector('[aria-selected=true]:not([disabled])') ?? list.value?.querySelector('[role=option]:not([disabled])')
  target?.focus()
}
function toggle() {
  if (open.value) open.value = false
  else openList()
}

function select(opt) {
  if (optDisabled(opt)) return
  emit('update:modelValue', optValue(opt))
  open.value = false
  trigger.value?.focus()
}

function onEscape(e) {
  if (!open.value) return
  e.stopPropagation()
  open.value = false
  trigger.value?.focus()
}

function onListKeydown(e) {
  /* 목록은 body 끝에 있어 Tab 이 문서 끝으로 빠진다. 닫고 트리거로 되돌린 뒤 기본 동작에 맡기면 트리거의 앞뒤 요소로 이동한다 */
  if (e.key === 'Tab') {
    open.value = false
    trigger.value?.focus()
    return
  }
  moveFocus(e, list.value, '[role=option]')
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
