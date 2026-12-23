<template>
  <div ref="root" class="relative inline-flex font-sans" @keydown.esc="onEscape" @focusout="onFocusout">
    <button
      ref="trigger"
      type="button"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="open ? menuId : undefined"
      :aria-label="ariaLabel || undefined"
      class="inline-flex items-center justify-center gap-2 rounded-md text-action-secondary-text box-border cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-none focus-visible:ring-2! focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-text-disabled disabled:hover:bg-bg-disabled"
      :class="[iconOnly ? sizeClass.square : sizeClass.padding, sizeClass.height, variantClass]"
      :disabled="disabled"
      @click="toggle"
      @keydown.down.prevent="openMenu"
    >
      <slot name="trigger">{{ label }}</slot>
    </button>
    <!-- overflow 조상에 잘리지 않도록 body 로 내보낸다. 모달 안에서도 보이도록 모달과 같은 층에 둔다 -->
    <Teleport v-if="open" to="body">
      <div
        :id="menuId"
        ref="menu"
        role="menu"
        class="box-border rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-y-auto z-(--z-modal) font-sans"
        :style="[floatingStyle, { width }]"
        @keydown="onMenuKeydown"
        @keydown.esc="onEscape"
        @focusout="onFocusout"
      >
        <div v-if="heading" class="px-2.5 py-3 text-base font-semibold text-text-primary border-b border-border-subtle">
          {{ heading }}
        </div>
        <template v-for="(section, si) in sections" :key="si">
          <div v-if="si > 0" class="h-px bg-border-subtle my-1" role="separator" />
          <div class="flex flex-col py-1" role="group">
            <button
              v-for="(item, ii) in section"
              :key="ii"
              type="button"
              role="menuitem"
              :disabled="item.disabled"
              class="flex items-center gap-2.5 px-2.5 py-2.5 mx-1 border-none bg-transparent rounded-sm text-base text-left [&_svg]:shrink-0 focus-visible:outline-none"
              :class="
                item.disabled
                  ? 'text-text-disabled cursor-not-allowed [&_svg]:text-text-disabled'
                  : 'text-text-primary cursor-pointer hover:bg-bg-surface-hover focus-visible:bg-bg-surface-hover [&_svg]:text-text-secondary'
              "
              @click="select(item)"
            >
              <component :is="item.icon" v-if="item.icon" aria-hidden="true" :size="16" :stroke-width="2" />
              <span>{{ item.label }}</span>
              <span v-if="item.kbd" class="ml-auto text-xs text-text-tertiary">{{ item.kbd }}</span>
            </button>
          </div>
        </template>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, useId, onMounted, onUnmounted } from 'vue'
import { moveFocus } from './utils/focus.js'
import { useFloating } from './utils/floating.js'

const props = defineProps({
  label: { type: String, default: '' },
  heading: { type: String, default: '' },
  sections: {
    type: Array,
    required: true
    // [[{ label, kbd, disabled, icon }]]
  },
  disabled: { type: Boolean, default: false },
  /* 메뉴 너비(CSS 값) */
  width: { type: String, default: '240px' },
  /* 트리거 크기. AButton 의 size 와 같은 값이며 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size: {
    type: String,
    default: 'xl',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  },
  /* 트리거 모양. ghost 는 테두리와 배경이 없어 위쪽 막대의 계정 메뉴처럼 다른 아이콘 버튼 옆에 둘 때 쓴다 */
  variant: {
    type: String,
    default: 'secondary',
    validator: (v) => ['secondary', 'ghost'].includes(v)
  },
  /* 트리거 버튼의 접근성 이름. 트리거에 글자 없이 아이콘만 넣을 때 쓴다 */
  ariaLabel: { type: String, default: '' },
  /* 참이면 트리거가 좌우 여백 없이 높이와 같은 폭의 정사각형이 된다. 표의 행 메뉴처럼 아이콘 하나만 넣을 때 쓰고 ariaLabel 을 함께 준다 */
  iconOnly: { type: Boolean, default: false },
  /* 메뉴를 트리거의 어느 쪽 끝에 맞출지 */
  align: {
    type: String,
    default: 'start',
    validator: (v) => ['start', 'end'].includes(v)
  }
})

const emit = defineEmits(['select'])

/* 트리거 높이를 옆에 놓인 AButton 과 맞추려고 AButton 의 SIZE 표와 같은 값을 둔다. 중복 정의라 AButton 이 바뀌면 함께 고친다(BACKLOG.md) */
const SIZE = {
  sm: { height: 'h-control-sm text-sm', padding: 'px-3', square: 'w-control-sm p-0 shrink-0' },
  md: { height: 'h-control-md text-sm', padding: 'px-3', square: 'w-control-md p-0 shrink-0' },
  lg: { height: 'h-control-lg text-base', padding: 'px-4', square: 'w-control-lg p-0 shrink-0' },
  xl: { height: 'h-control-xl text-base', padding: 'px-4', square: 'w-control-xl p-0 shrink-0' }
}
const sizeClass = computed(() => SIZE[props.size] || SIZE.xl)
/* AButton 의 secondary, ghost 와 같은 모양이다 */
const VARIANT = {
  secondary: 'bg-action-secondary-bg border border-action-secondary-border disabled:bg-bg-disabled disabled:border-border-disabled',
  ghost: 'bg-transparent border-none'
}
const variantClass = computed(() => VARIANT[props.variant] || VARIANT.secondary)

const open = ref(false)
const root = ref(null)
const trigger = ref(null)
const menu = ref(null)
const menuId = useId()

const { style: floatingStyle, update: updatePosition } = useFloating(trigger, menu, () => open.value, {
  placement: () => (props.align === 'end' ? 'bottom-end' : 'bottom-start'),
  offset: 6
})

/* 열리면 첫 항목으로 포커스를 옮겨 방향키로 바로 탐색할 수 있게 한다 */
async function openMenu() {
  open.value = true
  await nextTick()
  /* 위치가 잡히기 전의 메뉴는 visibility: hidden 이라 포커스를 받지 못한다. 먼저 배치하고 그 결과가 그려진 뒤에 옮긴다 */
  updatePosition()
  await nextTick()
  menu.value?.querySelector('[role=menuitem]:not([disabled])')?.focus()
}
function toggle() {
  if (open.value) open.value = false
  else openMenu()
}

function select(item) {
  if (item.disabled) return
  emit('select', item)
  open.value = false
  trigger.value?.focus()
}

function onEscape(e) {
  if (!open.value) return
  e.stopPropagation()
  open.value = false
  trigger.value?.focus()
}

function onMenuKeydown(e) {
  /* 메뉴는 body 끝에 있어 Tab 이 문서 끝으로 빠진다. 닫고 트리거로 되돌린 뒤 기본 동작에 맡기면 트리거의 앞뒤 요소로 이동한다 */
  if (e.key === 'Tab') {
    open.value = false
    trigger.value?.focus()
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

function onClickOutside(e) {
  if (!isInside(e.target)) open.value = false
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>
