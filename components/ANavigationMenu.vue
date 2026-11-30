<template>
  <nav ref="root" class="font-sans" :aria-label="ariaLabel || undefined" @keydown.esc="onEscape" @focusout="onFocusout">
    <ul ref="listEl" class="flex items-center gap-1 m-0 p-0 list-none" @keydown="onTopKeydown">
      <li v-for="item in items" :key="keyOf(item)" class="relative">
        <component
          :is="item.href && !item.children ? 'a' : 'button'"
          :ref="(el) => setTriggerRef(el, keyOf(item))"
          :type="item.href && !item.children ? undefined : 'button'"
          :href="item.href && !item.children ? item.href : undefined"
          :disabled="item.disabled || undefined"
          :aria-current="!item.children && modelValue === keyOf(item) ? 'page' : undefined"
          :aria-haspopup="item.children ? 'menu' : undefined"
          :aria-expanded="item.children ? openKey === keyOf(item) : undefined"
          :aria-controls="item.children && openKey === keyOf(item) ? menuId : undefined"
          class="inline-flex items-center gap-1 px-3 py-2 border-none rounded-md text-base font-medium no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          :class="
            item.disabled
              ? 'bg-transparent text-text-disabled cursor-not-allowed'
              : isActive(item) || openKey === keyOf(item)
                ? 'bg-bg-surface-hover text-text-primary cursor-pointer'
                : 'bg-transparent text-text-secondary cursor-pointer hover:bg-bg-surface-hover hover:text-text-primary'
          "
          @click="onItemClick(item, $event)"
          @keydown.down.prevent="item.children && open(item)"
        >
          {{ item.label }}
          <ChevronDown v-if="item.children" aria-hidden="true" class="text-icon-muted" :size="14" :stroke-width="2" />
        </component>
      </li>
    </ul>
    <!-- 하위 메뉴는 한 번에 하나만 열린다. overflow 조상에 잘리지 않도록 body 로 내보내고, 모달 안에서도 보이도록 모달과 같은 층에 둔다 -->
    <Teleport v-if="openItem" to="body">
      <div
        :id="menuId"
        ref="menu"
        role="menu"
        class="flex flex-col box-border p-1 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-y-auto z-(--z-modal) font-sans"
        :style="[floatingStyle, { width: menuWidth }]"
        @keydown="onMenuKeydown"
        @keydown.esc="onEscape"
        @focusout="onFocusout"
      >
        <component
          :is="child.href ? 'a' : 'button'"
          v-for="child in openItem.children"
          :key="keyOf(child)"
          role="menuitem"
          :type="child.href ? undefined : 'button'"
          :href="child.href || undefined"
          :disabled="child.disabled || undefined"
          :aria-current="modelValue === keyOf(child) ? 'page' : undefined"
          class="flex items-center shrink-0 px-2.5 py-2 border-none rounded-sm text-base text-left no-underline focus-visible:outline-none"
          :class="
            child.disabled
              ? 'bg-transparent text-text-disabled cursor-not-allowed'
              : modelValue === keyOf(child)
                ? 'bg-bg-surface-selected text-text-primary cursor-pointer'
                : 'bg-transparent text-text-primary cursor-pointer hover:bg-bg-surface-hover focus-visible:bg-bg-surface-hover'
          "
          @click="child.disabled ? $event.preventDefault() : select(child, openItem)"
        >
          {{ child.label }}
        </component>
      </div>
    </Teleport>
  </nav>
</template>

<script setup>
/**
 * 화면 상단의 주 내비게이션. 항목은 링크(href)나 버튼이고, children 이 있는 항목은
 * 화살표가 붙고 누르면 하위 메뉴가 펼쳐진다. 현재 위치는 v-model 로 호출부가 들고 있는다.
 */
import { ref, computed, nextTick, useId, onMounted, onUnmounted } from 'vue'
import { ChevronDown } from '@lucide/vue'
import { moveFocus } from './utils/focus.js'
import { useFloating } from './utils/floating.js'

const props = defineProps({
  items: {
    type: Array,
    required: true
    // [{ label, value, href, disabled, children: [{ label, value, href, disabled }] }]
  },
  /* 현재 위치 — 항목(또는 하위 항목)의 value. value 가 없으면 label 을 쓴다 */
  modelValue: { type: String, default: null },
  ariaLabel: { type: String, default: '' },
  /* 하위 메뉴 너비(CSS 값) */
  menuWidth: { type: String, default: '192px' }
})

const emit = defineEmits(['update:modelValue', 'select'])

const root = ref(null)
const listEl = ref(null)
const menu = ref(null)
const menuId = useId()
const openKey = ref(null)
const triggers = {}

const keyOf = (item) => item.value ?? item.label

/* 하위 메뉴가 열려 있는 최상위 항목 */
const openItem = computed(() => {
  if (openKey.value == null) return null
  return props.items.find((i) => i.children && keyOf(i) === openKey.value) ?? null
})
/* 열린 항목의 트리거 요소 — 하위 메뉴 위치의 기준 */
const openTrigger = computed(() => (openKey.value == null ? null : (triggers[openKey.value] ?? null)))

const { style: floatingStyle, update: updatePosition } = useFloating(openTrigger, menu, () => openItem.value != null, {
  placement: 'bottom-start',
  offset: 6
})

function setTriggerRef(el, key) {
  if (el) triggers[key] = el.$el ?? el
}

/* 하위 항목이 현재 위치면 그 부모도 활성으로 보인다 */
function isActive(item) {
  if (props.modelValue == null) return false
  if (item.children) return item.children.some((c) => keyOf(c) === props.modelValue)
  return keyOf(item) === props.modelValue
}

async function open(item) {
  if (item.disabled) return
  openKey.value = keyOf(item)
  await nextTick()
  /* 위치가 잡히기 전의 메뉴는 visibility: hidden 이라 포커스를 받지 못한다. 먼저 배치하고 그 결과가 그려진 뒤에 옮긴다 */
  updatePosition()
  await nextTick()
  menu.value?.querySelector('[role=menuitem]:not([disabled])')?.focus()
}

function onItemClick(item, event) {
  if (item.disabled) {
    event.preventDefault()
    return
  }
  if (item.children) {
    if (openKey.value === keyOf(item)) openKey.value = null
    else open(item)
    return
  }
  openKey.value = null
  select(item)
}

function select(item, parent) {
  if (item.disabled) return
  emit('update:modelValue', keyOf(item))
  emit('select', item)
  if (parent) {
    openKey.value = null
    triggers[keyOf(parent)]?.focus()
  }
}

function closeToTrigger() {
  const key = openKey.value
  openKey.value = null
  triggers[key]?.focus()
}

function onEscape(e) {
  if (openKey.value == null) return
  e.stopPropagation()
  closeToTrigger()
}

/* 최상위 항목 사이는 좌우 방향키(와 Home·End)로 이동한다 */
function onTopKeydown(e) {
  moveFocus(e, listEl.value, 'li > a, li > button', { horizontal: true })
}

function onMenuKeydown(e) {
  /* 메뉴는 body 끝에 있어 Tab 이 문서 끝으로 빠진다. 닫고 부모 항목으로 되돌린 뒤 기본 동작에 맡기면 그 앞뒤 요소로 이동한다 */
  if (e.key === 'Tab') {
    closeToTrigger()
    return
  }
  moveFocus(e, menu.value, '[role=menuitem]')
}

/* 하위 메뉴가 루트 밖(body)에 있으므로 안쪽 판정에 메뉴도 포함한다 */
function isInside(target) {
  return !!(root.value?.contains(target) || menu.value?.contains(target))
}

/* Tab 으로 포커스가 밖으로 나가면 닫는다. relatedTarget 이 없는 경우는 건드리지 않는다 */
function onFocusout(e) {
  if (openKey.value != null && e.relatedTarget && !isInside(e.relatedTarget)) openKey.value = null
}

function onClickOutside(e) {
  if (!isInside(e.target)) openKey.value = null
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>
