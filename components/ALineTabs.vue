<template>
  <!--
    패널 슬롯이 없으면 탭 목록 하나만 루트로 그린다. 루트가 한 요소여야 호출부의 scoped 스타일, $el, Transition 이 그대로 동작한다.
    슬롯이 있으면 탭 목록과 패널을 나란히 그린다(Fragment). 탭 목록은 가로 스크롤 영역이라 패널을 그 안에 넣을 수 없다.
    두 경우 모두 class 같은 속성은 탭 목록에 붙인다. 슬롯 유무에 따라 호출부 class 가 붙는 요소가 달라지지 않게 하려는 것이다.
  -->
  <div
    v-if="!$slots.default"
    ref="wrap"
    role="tablist"
    :aria-label="ariaLabel || undefined"
    :class="LIST_CLASS"
    v-bind="$attrs"
    @keydown="onKeydown"
  >
    <button v-for="(tab, i) in tabs" :key="keyOf(tab)" :ref="(el) => setTabRef(el, i)" v-bind="tabAttrs(tab, i)" @click="select(tab)">
      {{ tab.label }}
    </button>
    <span aria-hidden="true" :class="UNDERLINE_CLASS" :style="underlineStyle" />
  </div>
  <template v-else>
    <div ref="wrap" role="tablist" :aria-label="ariaLabel || undefined" :class="LIST_CLASS" v-bind="$attrs" @keydown="onKeydown">
      <button v-for="(tab, i) in tabs" :key="keyOf(tab)" :ref="(el) => setTabRef(el, i)" v-bind="tabAttrs(tab, i)" @click="select(tab)">
        {{ tab.label }}
      </button>
      <span aria-hidden="true" :class="UNDERLINE_CLASS" :style="underlineStyle" />
    </div>
    <div
      :id="panelId"
      role="tabpanel"
      :aria-labelledby="activeTabId"
      tabindex="0"
      class="pt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      <slot :value="active" />
    </div>
  </template>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount, useId, useSlots } from 'vue'
import { moveFocus } from './utils/focus.js'

/* 속성을 루트 대신 탭 목록에 직접 붙인다. 패널 슬롯이 있으면 루트가 두 요소라 자동 상속이 되지 않는다 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  tabs: {
    type: Array,
    required: true
    // [{ label, value, disabled }]
  },
  /* 선택된 탭의 value. value 가 없는 탭은 label 을 쓴다 */
  modelValue: { type: String, default: null },
  /* 탭 목록의 접근성 이름. 화면에 탭 목록 제목이 따로 없을 때 준다 */
  ariaLabel: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue'])
const slots = useSlots()

/* 탭이 폭을 넘치면 잘리지 않고 가로로 스크롤한다. 스크롤 영역은 테두리를 자르므로 아래 선은 안쪽 그림자로 그린다 */
const LIST_CLASS =
  'flex gap-6 relative overflow-x-auto overflow-y-hidden font-sans shadow-[inset_0_-1px_0_var(--color-border-default)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
const UNDERLINE_CLASS = 'absolute bottom-0 h-0.5 bg-text-primary transition-[left,width] duration-(--duration-base) ease-standard'
const TAB_CLASS =
  'shrink-0 bg-transparent border-none py-2 px-0.5 pb-3 text-base whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring'

const keyOf = (tab) => tab.value ?? tab.label

/* 탭 값은 label 일 수도 있어 공백이 들어갈 수 있다. id 에는 값 대신 순서를 쓴다 */
const baseId = useId()
const tabId = (i) => `${baseId}-tab-${i}`
const panelId = `${baseId}-panel`

const firstEnabled = props.tabs.find((t) => !t.disabled)
const active = ref(props.modelValue ?? (firstEnabled ? keyOf(firstEnabled) : null))
const wrap = ref(null)
const tabRefs = ref([])
const underlineStyle = ref({ left: '2px', width: '0px' })

/* 패널은 선택된 탭의 이름으로 읽힌다. 선택 값이 tabs 에 없으면 가리킬 탭이 없다 */
const activeTabId = computed(() => {
  const i = props.tabs.findIndex((t) => keyOf(t) === active.value)
  return i < 0 ? undefined : tabId(i)
})

/* Tab 키로는 탭 하나에만 멈춘다(나머지는 방향키로 이동). 선택된 탭이 없거나 비활성이면 첫 활성 탭에 멈춘다 */
const tabStop = computed(() => {
  const enabled = props.tabs.filter((t) => !t.disabled)
  const current = enabled.find((t) => keyOf(t) === active.value) ?? enabled[0]
  return current ? keyOf(current) : null
})

function tabAttrs(tab, i) {
  const selected = active.value === keyOf(tab)
  return {
    type: 'button',
    role: 'tab',
    id: tabId(i),
    'aria-selected': selected,
    /* 패널 슬롯이 없으면 가리킬 패널이 없으므로 붙이지 않는다 */
    'aria-controls': slots.default ? panelId : undefined,
    tabindex: tabStop.value === keyOf(tab) ? 0 : -1,
    disabled: tab.disabled,
    class: [
      TAB_CLASS,
      tab.disabled
        ? 'text-text-disabled cursor-not-allowed font-medium'
        : selected
          ? 'text-text-primary font-semibold cursor-pointer'
          : 'text-text-tertiary font-medium cursor-pointer'
    ]
  }
}

function onKeydown(event) {
  moveFocus(event, wrap.value, '[role=tab]', { horizontal: true })
}

function setTabRef(el, i) {
  if (el) tabRefs.value[i] = el
}

function updateUnderline() {
  const i = props.tabs.findIndex((t) => keyOf(t) === active.value)
  /* 선택 값이 tabs 에 없으면 엉뚱한 탭 아래에 남지 않게 숨긴다 */
  if (i < 0) {
    underlineStyle.value = { ...underlineStyle.value, width: '0px' }
    return
  }
  const el = tabRefs.value[i]
  if (!el || !wrap.value) return
  const wr = wrap.value.getBoundingClientRect()
  const tr = el.getBoundingClientRect()
  /* 스크롤된 만큼 더해야 밑줄이 탭과 함께 움직인다 */
  const left = tr.left - wr.left + wrap.value.scrollLeft
  underlineStyle.value = { left: left + 2 + 'px', width: tr.width - 4 + 'px' }
}

/* 선택된 탭이 스크롤 밖에 있으면 보이는 곳으로 옮긴다. scrollIntoView 는 페이지까지 세로로 움직일 수 있어 가로만 직접 맞춘다 */
function revealActive() {
  const el = tabRefs.value[props.tabs.findIndex((t) => keyOf(t) === active.value)]
  const box = wrap.value
  if (!el || !box) return
  const start = el.offsetLeft // wrap 이 relative 라 탭의 offsetLeft 는 wrap 기준이다
  const end = start + el.offsetWidth
  if (start < box.scrollLeft) box.scrollLeft = start
  else if (end > box.scrollLeft + box.clientWidth) box.scrollLeft = end - box.clientWidth
}

function select(tab) {
  if (tab.disabled) return
  active.value = keyOf(tab)
  emit('update:modelValue', keyOf(tab))
  nextTick(() => {
    updateUnderline()
    revealActive()
  })
}

/* v-model 로 바깥에서 값을 바꾸면 따라간다 */
watch(
  () => props.modelValue,
  (value) => {
    if (value == null || value === active.value) return
    active.value = value
    nextTick(() => {
      updateUnderline()
      revealActive()
    })
  }
)

/* 탭이 추가·삭제되거나 문구가 바뀌면 선택된 탭의 위치와 폭이 달라진다 */
watch(
  () => props.tabs,
  () => nextTick(updateUnderline),
  { deep: true }
)

/* 창 크기뿐 아니라 부모 레이아웃 때문에 컨테이너 폭이 바뀌어도 탭 위치가 달라진다 */
let resizeObserver = null
onMounted(() => {
  /*
   * 초기값 없이 쓰면 화면은 첫 활성 탭을 선택한 것처럼 보이지만 호출부 값은 null 로 남는다.
   * 값에 따라 패널을 그리는 호출부가 빈 화면을 보이지 않도록 화면에 보이는 값을 한 번 알려 맞춘다.
   */
  if (props.modelValue == null && active.value != null) emit('update:modelValue', active.value)
  nextTick(() => {
    updateUnderline()
    revealActive()
  })
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(updateUnderline)
    resizeObserver.observe(wrap.value)
    observed = wrap.value
  } else window.addEventListener('resize', updateUnderline)
  /* 웹폰트가 늦게 적용되면 글자 폭이 바뀌어 밑줄이 어긋난다 */
  document.fonts?.ready.then(updateUnderline)
})

/* 패널 슬롯이 생기거나 없어지면 탭 목록 요소가 새로 만들어진다. 크기 관찰 대상과 밑줄 위치를 새 요소에 맞춘다 */
let observed = null
watch(wrap, (el) => {
  if (!el || !resizeObserver || el === observed) return
  if (observed) resizeObserver.unobserve(observed)
  resizeObserver.observe(el)
  observed = el
  nextTick(() => {
    updateUnderline()
    revealActive()
  })
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  window.removeEventListener('resize', updateUnderline)
})
</script>
