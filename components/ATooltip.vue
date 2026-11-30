<template>
  <div
    ref="root"
    class="relative inline-flex font-sans"
    @mouseenter="hovered = true"
    @mouseleave="onMouseleave"
    @focusin="focused = true"
    @focusout="onFocusout"
    @keydown.esc="onEscape"
  >
    <!-- tooltipId 를 대상 요소의 aria-describedby 에 넣으면 보조기기가 툴팁 문구를 설명으로 읽는다 -->
    <slot :tooltip-id="id" />
    <!-- 설명 대상은 항상 DOM 에 있어야 한다. 보이는 말풍선은 열릴 때만 그리므로 문구를 화면 밖 요소로 따로 둔다 -->
    <span :id="id" role="tooltip" class="sr-only">{{ text }}</span>
    <!-- overflow 조상에 잘리지 않도록 body 로 내보낸다. 모달 안에서도 보이도록 모달과 같은 층에 둔다 -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-(--duration-fast) ease-standard"
        enter-from-class="opacity-0"
        leave-active-class="transition-opacity duration-(--duration-fast) ease-standard"
        leave-to-class="opacity-0"
      >
        <!-- 화살표를 말풍선 밖으로 삐져나오게 두면 높이 측정이 어긋난다. 말풍선과 화살표를 세로로 쌓아 한 덩어리로 배치한다 -->
        <div
          v-if="shown"
          ref="panel"
          aria-hidden="true"
          class="flex items-start pointer-events-none z-(--z-modal) font-sans"
          :class="side === 'bottom' ? 'flex-col-reverse' : 'flex-col'"
          :style="panelStyle"
        >
          <div
            class="px-2.5 py-1.5 rounded-sm bg-bg-inverse text-text-inverse text-xs shadow-elevation-2"
            :class="maxWidth ? 'whitespace-normal' : 'whitespace-nowrap'"
            :style="{ maxWidth: maxWidth || undefined }"
          >
            {{ text }}
          </div>
          <div
            class="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
            :class="side === 'bottom' ? 'border-b-[5px] border-b-bg-inverse' : 'border-t-[5px] border-t-bg-inverse'"
            :style="{ marginLeft: `${arrowLeft}px` }"
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, useId, onBeforeUnmount } from 'vue'
import { useFloating } from './utils/floating.js'

/* 화살표 높이·반폭(px) — border-[5px] 과 맞춘다 */
const ARROW = 5
/* 대상과 말풍선 사이 간격(px). 화살표가 그 안에 들어간다 */
const GAP = 8
/* 화살표가 말풍선 모서리에 걸치지 않게 두는 여백(px) */
const ARROW_INSET = 4

const props = defineProps({
  text: { type: String, required: true },
  placement: {
    type: String,
    default: 'top',
    validator: (v) => ['top', 'bottom', 'top-start', 'top-end', 'bottom-start', 'bottom-end'].includes(v)
  },
  /* 나타나기까지의 지연(ms). 0 이면 바로 나타난다 */
  delay: { type: Number, default: 0 },
  /* 최대 너비(CSS 값). 지정하면 그 너비에서 줄바꿈하고, 없으면 한 줄로 표시한다 */
  maxWidth: { type: String, default: '' }
})

const id = useId()
const root = ref(null)
const panel = ref(null)

const hovered = ref(false)
const focused = ref(false)
/* Escape 로 툴팁만 숨긴다 — 포커스나 마우스가 벗어나면 다시 원래대로 */
const dismissed = ref(false)
const shown = ref(false)

const wanted = computed(() => (hovered.value || focused.value) && !dismissed.value)

let timer = null
watch(wanted, (value) => {
  clearTimeout(timer)
  if (!value) shown.value = false
  else if (props.delay > 0) timer = setTimeout(() => (shown.value = true), props.delay)
  else shown.value = true
})
onBeforeUnmount(() => clearTimeout(timer))

/* 기준은 감싼 래퍼가 아니라 슬롯의 대상 요소다 — 래퍼가 flex 부모 안에서 늘어나도 말풍선은 대상의 가운데를 가리킨다 */
const anchor = computed(() => root.value?.firstElementChild ?? root.value)

const { style: floatingStyle, placement: actualPlacement } = useFloating(anchor, panel, () => shown.value, {
  placement: () => props.placement,
  offset: GAP - ARROW
})

/* 자리가 없어 뒤집혔으면 화살표도 실제 방향을 따른다 */
const side = computed(() => actualPlacement.value.split('-')[0])

/* 말풍선은 짧아서 스크롤할 일이 없다. useFloating 이 주는 maxHeight 는 쓰지 않는다 */
const panelStyle = computed(() => {
  const { maxHeight, ...rest } = floatingStyle.value
  return rest
})

/* 가로 보정으로 말풍선이 밀려도 화살표는 대상의 가운데를 가리킨다 */
const arrowLeft = ref(0)
watch(
  floatingStyle,
  (style) => {
    const target = anchor.value
    const el = panel.value
    if (!target || !el || style.visibility === 'hidden') return
    const rect = target.getBoundingClientRect()
    const center = rect.left + rect.width / 2 - parseFloat(style.left)
    const max = el.offsetWidth - ARROW - ARROW_INSET
    arrowLeft.value = Math.min(Math.max(center, ARROW + ARROW_INSET), Math.max(ARROW + ARROW_INSET, max)) - ARROW
  },
  { flush: 'post' }
)

function onMouseleave() {
  hovered.value = false
  dismissed.value = false
}
function onFocusout() {
  focused.value = false
  dismissed.value = false
}

/* 처음 누른 Escape 는 여기서 소비한다 — 모달 안에서 쓸 때 모달까지 함께 닫히지 않게 */
function onEscape(e) {
  if (dismissed.value) return
  dismissed.value = true
  e.stopPropagation()
}
</script>
