<template>
  <div
    ref="root"
    class="relative inline-flex font-sans"
    @mouseenter="overTrigger = true"
    @mouseleave="onTriggerLeave"
    @focusin="focused = true"
    @focusout="onFocusout"
    @keydown.esc="onEscape"
    @keydown.tab="onTriggerTab"
  >
    <slot name="trigger" :open="shown" />
    <!-- overflow 조상에 잘리지 않도록 body 로 내보낸다. 모달 안에서도 보이도록 모달과 같은 층에 둔다 -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-(--duration-fast) ease-standard"
        enter-from-class="opacity-0"
        leave-active-class="transition-opacity duration-(--duration-fast) ease-standard"
        leave-to-class="opacity-0"
      >
        <div
          v-if="shown"
          ref="card"
          class="bg-bg-surface border border-border-default rounded-lg p-5 flex gap-6 overflow-y-auto shadow-elevation-2 z-(--z-modal) font-sans"
          :style="[floatingStyle, { width }]"
          @mouseenter="overCard = true"
          @mouseleave="overCard = false"
          @focusin="focused = true"
          @focusout="onFocusout"
          @keydown.esc="onEscape"
          @keydown.tab="onCardTab"
        >
          <slot>
            <slot name="avatar">
              <div class="w-10 h-10 rounded-full bg-bg-inverse shrink-0" />
            </slot>
            <div class="flex flex-col gap-2">
              <div class="text-sm font-semibold text-text-primary">{{ title }}</div>
              <div class="text-sm text-text-secondary">{{ description }}</div>
              <div v-if="meta" class="text-xs text-text-tertiary">{{ meta }}</div>
            </div>
          </slot>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { FOCUSABLE } from './utils/focus.js'
import { useFloating } from './utils/floating.js'

const props = defineProps({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  meta: { type: String, default: '' },
  /* 카드 너비(CSS 값) */
  width: { type: String, default: '300px' },
  placement: {
    type: String,
    default: 'bottom-start',
    validator: (v) => ['top', 'bottom', 'top-start', 'top-end', 'bottom-start', 'bottom-end'].includes(v)
  },
  /* 나타나기까지의 지연(ms). 0 이면 바로 나타난다 */
  openDelay: { type: Number, default: 0 },
  /* 사라지기까지의 지연(ms). 트리거에서 카드로 마우스를 옮기는 사이 닫히지 않게 한다 */
  closeDelay: { type: Number, default: 100 }
})

const root = ref(null)
const card = ref(null)

const overTrigger = ref(false)
const overCard = ref(false)
const focused = ref(false)
/* Escape 로 카드만 숨긴다 — 포커스나 마우스가 벗어나면 다시 원래대로 */
const dismissed = ref(false)
const shown = ref(false)

const wanted = computed(() => (overTrigger.value || overCard.value || focused.value) && !dismissed.value)

let timer = null
function schedule(value, delay) {
  clearTimeout(timer)
  if (shown.value === value) return
  if (delay > 0) timer = setTimeout(() => (shown.value = value), delay)
  else shown.value = value
}
/* Escape 로 숨길 때는 기다리지 않는다 */
watch(wanted, (value) => schedule(value, value ? props.openDelay : dismissed.value ? 0 : props.closeDelay))
onBeforeUnmount(() => clearTimeout(timer))

const { style: floatingStyle } = useFloating(root, card, () => shown.value, {
  placement: () => props.placement,
  offset: 8
})

const isInside = (target) => !!(root.value?.contains(target) || card.value?.contains(target))
const focusables = (el) => (el ? [...el.querySelectorAll(FOCUSABLE)] : [])

function onTriggerLeave() {
  overTrigger.value = false
  dismissed.value = false
}

/* 카드가 루트 밖(body)에 있으므로, 트리거와 카드 사이를 오가는 포커스 이동은 이탈로 보지 않는다 */
function onFocusout(e) {
  if (e.relatedTarget && isInside(e.relatedTarget)) return
  focused.value = false
  dismissed.value = false
}

/* 처음 누른 Escape 는 여기서 소비한다 — 모달 안에서 쓸 때 모달까지 함께 닫히지 않게 */
function onEscape(e) {
  if (dismissed.value) return
  /* 포커스가 카드 안에 있으면 카드와 함께 사라지지 않게 트리거로 되돌린다 */
  if (card.value?.contains(document.activeElement)) focusables(root.value).pop()?.focus()
  dismissed.value = true
  e.stopPropagation()
}

/*
 * 카드는 body 끝에 있지만 Tab 순서에서는 트리거 바로 뒤에 있는 것처럼 잇는다:
 * 트리거 → 카드 안 요소들 → 트리거 다음 요소.
 */
function onTriggerTab(e) {
  if (e.shiftKey || !shown.value) return
  const inCard = focusables(card.value)
  if (!inCard.length || document.activeElement !== focusables(root.value).pop()) return
  e.preventDefault()
  inCard[0].focus()
}
function onCardTab(e) {
  const inCard = focusables(card.value)
  const anchor = focusables(root.value).pop()
  if (!anchor) return
  if (e.shiftKey && document.activeElement === inCard[0]) {
    e.preventDefault()
    anchor.focus()
  } else if (!e.shiftKey && document.activeElement === inCard[inCard.length - 1]) {
    /* 트리거로 되돌리고 기본 동작에 맡기면 트리거 다음 요소로 이동한다 */
    anchor.focus()
  }
}
</script>
