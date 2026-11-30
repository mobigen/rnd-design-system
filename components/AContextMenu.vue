<template>
  <div ref="root" class="relative font-sans" @contextmenu="onContextMenu" @click="open = false" @focusout="onFocusout">
    <slot />
    <!-- overflow 조상에 잘리지 않도록 body 로 내보내고 클릭한 화면 좌표에 fixed 로 둔다 -->
    <Teleport v-if="open" to="body">
      <div
        ref="menu"
        role="menu"
        class="fixed box-border rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-y-auto text-left z-(--z-modal) flex flex-col font-sans"
        :style="{ left: pos.x + 'px', top: pos.y + 'px', width, maxHeight: `calc(100vh - ${EDGE * 2}px)` }"
        @contextmenu.prevent
        @keydown="onMenuKeydown"
        @keydown.esc.stop="closeAndRestore"
        @focusout="onFocusout"
      >
        <template v-for="(item, i) in items" :key="i">
          <div v-if="item.divider" class="h-px shrink-0 bg-border-default my-1" role="separator" />
          <button
            v-else
            type="button"
            role="menuitem"
            :disabled="item.disabled"
            class="flex items-center gap-2 p-2.5 shrink-0 border-none bg-transparent text-base text-left rounded-sm focus-visible:outline-none"
            :class="
              item.disabled
                ? 'text-text-disabled cursor-not-allowed'
                : 'text-text-primary cursor-pointer hover:bg-bg-surface-hover focus-visible:bg-bg-surface-hover'
            "
            @click="select(item)"
          >
            <component :is="item.icon" v-if="item.icon" aria-hidden="true" class="shrink-0" :size="13" :stroke-width="2.5" />
            {{ item.label }}
            <span v-if="item.kbd" class="ml-auto text-xs text-text-tertiary">{{ item.kbd }}</span>
          </button>
        </template>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { moveFocus } from './utils/focus.js'

defineProps({
  items: {
    type: Array,
    required: true
    // [{ label, kbd, disabled, divider, icon }]
  },
  /* 메뉴 너비(CSS 값) */
  width: { type: String, default: '180px' }
})

const emit = defineEmits(['select'])

/* 메뉴와 뷰포트 가장자리 사이에 남기는 여백(px) */
const EDGE = 8

const open = ref(false)
const pos = ref({ x: 0, y: 0 })
const root = ref(null)
const menu = ref(null)

/* 메뉴를 열기 전에 포커스가 있던 요소 — Escape·선택으로 닫을 때 되돌린다 */
let previous = null

/* 키보드(컨텍스트 메뉴 키, Shift+F10)로 열면 마우스 좌표가 없거나 믿을 수 없다. macOS 의 Ctrl+클릭은 button 이 0 이어도 마우스다 */
function isKeyboardOpen(e) {
  if (e.clientX === 0 && e.clientY === 0) return true
  if (e.pointerType === 'touch' || e.pointerType === 'pen') return false
  return e.button !== 2 && !e.ctrlKey
}

async function onContextMenu(e) {
  e.preventDefault()
  /* 이미 열린 채로 다시 우클릭하면 포커스가 메뉴 안에 있다. 처음 기억한 요소를 유지한다 */
  if (!open.value) previous = document.activeElement
  let { clientX: x, clientY: y } = e
  if (isKeyboardOpen(e)) {
    /* 포커스된 요소(감싼 영역 밖이거나 없으면 감싼 영역)의 왼쪽 아래에 띄운다 */
    const anchor = previous && root.value?.contains(previous) ? previous : root.value
    const rect = anchor.getBoundingClientRect()
    x = rect.left
    y = rect.bottom
  }
  pos.value = { x, y }
  open.value = true
  await nextTick()
  const el = menu.value
  if (!el) return
  /* 메뉴 크기는 그려진 뒤에야 알 수 있다. 화면 밖으로 나가는 만큼 안쪽으로 당긴다 */
  pos.value = {
    x: Math.max(EDGE, Math.min(x, window.innerWidth - el.offsetWidth - EDGE)),
    y: Math.max(EDGE, Math.min(y, window.innerHeight - el.offsetHeight - EDGE))
  }
  el.querySelector('[role=menuitem]:not([disabled])')?.focus()
}

function select(item) {
  if (item.disabled) return
  emit('select', item)
  closeAndRestore()
}

function closeAndRestore() {
  open.value = false
  if (previous && previous !== document.body && typeof previous.focus === 'function') previous.focus()
  previous = null
}

function onMenuKeydown(e) {
  /* 메뉴는 body 끝에 있어 Tab 이 문서 끝으로 빠진다. 닫고 원래 요소로 되돌린 뒤 기본 동작에 맡기면 그 앞뒤 요소로 이동한다 */
  if (e.key === 'Tab') {
    closeAndRestore()
    return
  }
  moveFocus(e, menu.value, '[role=menuitem]')
}

/* 메뉴가 루트 밖(body)에 있으므로 안쪽 판정에 메뉴도 포함한다 */
function isInside(target) {
  return !!(root.value?.contains(target) || menu.value?.contains(target))
}

/* Tab 으로 포커스가 밖으로 나가면 닫는다. relatedTarget 이 없는 경우(창 전환, 일부 브라우저의 버튼 클릭)는 건드리지 않는다 */
function onFocusout(e) {
  if (open.value && e.relatedTarget && !isInside(e.relatedTarget)) open.value = false
}

/* 감싼 영역 바깥을 누르거나 다른 곳에서 우클릭해도 닫히도록, 열려 있는 동안만 문서 전체를 듣는다 */
function onOutside(e) {
  if (!isInside(e.target)) open.value = false
}
/* 화면 좌표에 고정돼 있어 스크롤하면 대상과 어긋난다. 스크롤·창 크기 변경 시에는 닫는다 */
function onViewportChange(e) {
  /* 메뉴 안쪽 스크롤(긴 메뉴, 방향키 이동)은 제외한다 */
  if (e.type === 'scroll' && e.target instanceof Node && menu.value?.contains(e.target)) return
  open.value = false
}
function bind() {
  document.addEventListener('mousedown', onOutside)
  document.addEventListener('contextmenu', onOutside)
  window.addEventListener('resize', onViewportChange)
  /* scroll 은 버블링하지 않으므로 capture 로 모든 스크롤 조상을 한 번에 잡는다 */
  window.addEventListener('scroll', onViewportChange, { capture: true, passive: true })
}
function unbind() {
  document.removeEventListener('mousedown', onOutside)
  document.removeEventListener('contextmenu', onOutside)
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, { capture: true })
}
watch(open, (value) => (value ? bind() : unbind()))
onBeforeUnmount(unbind)
</script>
