<template>
  <span ref="triggerRef">
    <slot name="trigger" :open="modelValue" :toggle="toggle" :close="close" />
  </span>
  <!-- v-if 를 Teleport 에 걸어 열릴 때마다 body 끝에 붙인다 — 같은 층(z-modal)에서는 나중에 열린 것이 위에 온다 -->
  <Teleport v-if="modelValue" to="body">
    <div
      ref="panelRef"
      class="fixed z-(--z-modal)"
      :style="{ left: `${position.left}px`, top: `${position.top}px`, transform: position.transform }"
    >
      <slot name="content" :close="close" />
    </div>
  </Teleport>
</template>

<script setup>
/**
 * 트리거 옆에 뜨는 위치 인식 플로팅 패널. 뷰포트 가장자리를 벗어나지 않도록
 * 가로 위치를 clamp 하고, 위쪽에 공간이 충분하면 위로, 아니면 아래로 펼친다
 * (placement 로 방향을 고정할 수 있다).
 *
 * 패널은 body 로 teleport 되고 fixed 로 배치되므로, 스크롤 가능한 사이드바 안의
 * 트리거(overflow: hidden/auto 조상)에 붙여도 잘리지 않는다. 모달 안에서 열려도
 * 모달에 가리지 않도록 모달과 같은 층(z-modal)에 둔다. 위치는 트리거의
 * getBoundingClientRect 를 기준으로 열릴 때·리사이즈·스크롤마다 다시 계산한다.
 * scroll 리스너는 capture 단계에 건다 — scroll 이벤트는 버블링하지 않으므로,
 * 트리거를 담은 임의의 스크롤 조상(예: overflow-y-auto 사이드바)에서 발생한
 * 스크롤까지 window 하나에서 잡으려면 capture 가 필요하다.
 *
 * 열림 상태는 v-model(boolean)로 호출부가 들고 있는다 — 트리거 클릭 한 곳뿐 아니라
 * "값을 고르면 자동으로 닫는다" 같은 호출부 쪽 로직도 자연스럽게 끼워 넣을 수 있다.
 */
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { pushLayer, popLayer, isTopLayer, FOCUSABLE } from './utils/focus.js'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  panelWidth: { type: Number, default: 280 },
  /* 위로 펼치기로 전환하는 기준 — 패널의 대략적인 높이 */
  panelMaxHeight: { type: Number, default: 320 },
  /* 펼치는 방향. auto 는 위쪽 공간이 충분하면 위, 아니면 아래 */
  placement: {
    type: String,
    default: 'auto',
    validator: (v) => ['auto', 'bottom', 'top'].includes(v)
  },
  /* 패널을 트리거의 어느 쪽 끝에 맞출지 */
  align: {
    type: String,
    default: 'start',
    validator: (v) => ['start', 'end'].includes(v)
  },
  /* 열릴 때 패널 안으로 포커스를 옮기고 Tab 을 패널 안에 가두며, 닫힐 때 트리거로 되돌린다 */
  autoFocus: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue'])

const triggerRef = ref(null)
const panelRef = ref(null)
const position = ref({ left: 0, top: 0, transform: 'none' })

function close() {
  emit('update:modelValue', false)
}
function toggle() {
  emit('update:modelValue', !props.modelValue)
}

function updatePosition() {
  if (!triggerRef.value) return
  const rect = triggerRef.value.getBoundingClientRect()
  const edgePadding = 8
  const wanted = props.align === 'end' ? rect.right - props.panelWidth : rect.left
  const left = Math.min(Math.max(wanted, edgePadding), Math.max(edgePadding, window.innerWidth - props.panelWidth - edgePadding))
  const canOpenAbove = rect.top >= props.panelMaxHeight + edgePadding * 2
  const above = props.placement === 'top' || (props.placement === 'auto' && canOpenAbove)
  position.value = {
    left,
    top: above ? rect.top - edgePadding : rect.bottom + edgePadding,
    transform: above ? 'translateY(-100%)' : 'none'
  }
}

function onClickOutside(e) {
  if (triggerRef.value?.contains(e.target)) return
  if (panelRef.value?.contains(e.target)) return
  close()
}

/* 패널은 body 끝에 있어 Tab 이 문서 밖(모달 안에서는 모달 밖)으로 빠진다. 패널의 처음과 끝을 이어 가둔다 */
function trapTab(e) {
  const panel = panelRef.value
  if (!panel) return
  const items = [...panel.querySelectorAll(FOCUSABLE)]
  if (!items.length) return
  const first = items[0]
  const last = items[items.length - 1]
  const active = document.activeElement
  if (e.shiftKey && (active === first || !panel.contains(active))) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
    e.preventDefault()
    first.focus()
  }
}

/*
 * autoFocus 가 아닐 때의 Tab 처리. 패널은 body 끝에 있지만 Tab 순서에서는 트리거 바로 뒤에 있는 것처럼 잇는다:
 * 트리거 → 패널 안 요소들 → 트리거 다음 요소.
 * 모달 안에서 열리면 팝오버가 맨 위 오버레이라 모달의 Tab 가두기가 쉬므로, 그 역할(모달의 처음과 끝 잇기)도 여기서 대신한다.
 */
function bridgeTab(e) {
  const panel = panelRef.value
  const trigger = triggerRef.value
  if (!panel || !trigger) return
  const active = document.activeElement
  const inPanel = [...panel.querySelectorAll(FOCUSABLE)]
  /* 트리거 슬롯 안의 마지막 포커스 가능 요소 — 패널이 그 바로 뒤에 있다고 본다 */
  const anchor = [...trigger.querySelectorAll(FOCUSABLE)].pop()
  const modal = trigger.closest('[aria-modal="true"]')
  const inModal = modal ? [...modal.querySelectorAll(FOCUSABLE)] : []
  const move = (el) => {
    if (!el) return
    e.preventDefault()
    el.focus()
  }

  if (panel.contains(active)) {
    if (e.shiftKey) {
      if (active === inPanel[0]) move(anchor ?? inModal[inModal.length - 1])
    } else if (active === inPanel[inPanel.length - 1]) {
      /* 모달 밖이면 트리거로 되돌리고 기본 동작에 맡긴다 — 브라우저가 트리거 다음 요소로 옮긴다 */
      if (modal) move(inModal[(inModal.indexOf(anchor) + 1) % inModal.length])
      else anchor?.focus()
    }
    return
  }
  if (!e.shiftKey && anchor && active === anchor && inPanel.length) {
    move(inPanel[0])
    return
  }
  if (!modal) return
  if (!modal.contains(active)) move(e.shiftKey ? inModal[inModal.length - 1] : inModal[0])
  else if (e.shiftKey && active === inModal[0]) move(inModal[inModal.length - 1])
  else if (!e.shiftKey && active === inModal[inModal.length - 1]) move(inModal[0])
}

function onKeydown(e) {
  /* 모달 안에서 열렸을 때 Escape 한 번에 모달까지 닫히지 않도록, 맨 위 오버레이일 때만 처리한다 */
  if (!props.modelValue || !isTopLayer(layer)) return
  if (e.key === 'Escape') close()
  else if (e.key !== 'Tab') return
  else if (props.autoFocus) trapTab(e)
  else bridgeTab(e)
}

let bound = false
let layer = null
function bindGlobalListeners() {
  if (bound) return
  bound = true
  layer = pushLayer()
  document.addEventListener('mousedown', onClickOutside)
  window.addEventListener('resize', updatePosition)
  window.addEventListener('scroll', updatePosition, { capture: true, passive: true })
  window.addEventListener('keydown', onKeydown)
}
function unbindGlobalListeners() {
  if (!bound) return
  bound = false
  popLayer(layer)
  layer = null
  document.removeEventListener('mousedown', onClickOutside)
  window.removeEventListener('resize', updatePosition)
  window.removeEventListener('scroll', updatePosition, { capture: true })
  window.removeEventListener('keydown', onKeydown)
}

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      bindGlobalListeners()
      nextTick(() => {
        updatePosition()
        if (props.autoFocus) panelRef.value?.querySelector(FOCUSABLE)?.focus()
      })
    } else {
      /* 이 시점에는 패널이 아직 DOM 에 있다. 포커스가 패널 안에 남아 있을 때만 트리거로 되돌린다(패널과 함께 사라지지 않게) */
      if (props.autoFocus && typeof document !== 'undefined' && panelRef.value?.contains(document.activeElement)) {
        triggerRef.value?.querySelector(FOCUSABLE)?.focus()
      }
      unbindGlobalListeners()
    }
  },
  { immediate: true }
)
onBeforeUnmount(unbindGlobalListeners)

defineExpose({ updatePosition })
</script>
