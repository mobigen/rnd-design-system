<template>
  <div
    ref="wrap"
    role="tablist"
    class="flex gap-6 border-b border-border-default relative font-sans"
    @keydown="moveFocus($event, wrap, '[role=tab]', { horizontal: true })"
  >
    <button
      v-for="(tab, i) in tabs"
      :key="keyOf(tab)"
      :ref="(el) => setTabRef(el, i)"
      type="button"
      role="tab"
      :aria-selected="active === keyOf(tab)"
      :tabindex="tabStop === keyOf(tab) ? 0 : -1"
      class="bg-transparent border-none py-2 px-0.5 pb-3 -mb-px text-base whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      :class="
        tab.disabled
          ? 'text-text-disabled cursor-not-allowed font-medium'
          : active === keyOf(tab)
            ? 'text-text-primary font-semibold cursor-pointer'
            : 'text-text-tertiary font-medium cursor-pointer'
      "
      :disabled="tab.disabled"
      @click="select(tab)"
    >
      {{ tab.label }}
    </button>
    <span
      aria-hidden="true"
      class="absolute -bottom-px h-0.5 bg-text-primary transition-[left,width] duration-(--duration-base) ease-standard"
      :style="underlineStyle"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { moveFocus } from './utils/focus.js'

const props = defineProps({
  tabs: {
    type: Array,
    required: true
    // [{ label, value, disabled }]
  },
  /* 선택된 탭의 value. value 가 없는 탭은 label 을 쓴다 */
  modelValue: { type: String, default: null }
})

const emit = defineEmits(['update:modelValue'])

const keyOf = (tab) => tab.value ?? tab.label

const firstEnabled = props.tabs.find((t) => !t.disabled)
const active = ref(props.modelValue ?? (firstEnabled ? keyOf(firstEnabled) : null))
const wrap = ref(null)
const tabRefs = ref([])
const underlineStyle = ref({ left: '2px', width: '0px' })

/* Tab 키로는 탭 하나에만 멈춘다(나머지는 방향키로 이동). 선택된 탭이 없거나 비활성이면 첫 활성 탭에 멈춘다 */
const tabStop = computed(() => {
  const enabled = props.tabs.filter((t) => !t.disabled)
  const current = enabled.find((t) => keyOf(t) === active.value) ?? enabled[0]
  return current ? keyOf(current) : null
})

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
  underlineStyle.value = { left: tr.left - wr.left + 2 + 'px', width: tr.width - 4 + 'px' }
}

function select(tab) {
  if (tab.disabled) return
  active.value = keyOf(tab)
  emit('update:modelValue', keyOf(tab))
  nextTick(updateUnderline)
}

/* v-model 로 바깥에서 값을 바꾸면 따라간다 */
watch(
  () => props.modelValue,
  (value) => {
    if (value == null || value === active.value) return
    active.value = value
    nextTick(updateUnderline)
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
  nextTick(updateUnderline)
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(updateUnderline)
    resizeObserver.observe(wrap.value)
  } else window.addEventListener('resize', updateUnderline)
  /* 웹폰트가 늦게 적용되면 글자 폭이 바뀌어 밑줄이 어긋난다 */
  document.fonts?.ready.then(updateUnderline)
})
onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  window.removeEventListener('resize', updateUnderline)
})
</script>
