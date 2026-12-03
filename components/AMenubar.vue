<template>
  <!--
    항목 하나를 골라 강조하는 버튼 묶음이다. 동작을 실행하는 메뉴가 아니라 role="menubar" 를 쓰지 않고,
    연결된 패널이 없어 tablist 도 맞지 않는다. 방향키로 항목 사이를 옮기는 버튼 묶음이라 toolbar 로 두고
    선택 상태는 각 버튼의 aria-pressed 로 알린다.
  -->
  <div
    ref="root"
    role="toolbar"
    :aria-label="ariaLabel || undefined"
    class="inline-flex items-center gap-1 p-1 rounded-lg border border-border-default bg-bg-surface shadow-elevation-1 font-sans"
    @keydown="moveFocus($event, root, 'button', { horizontal: true })"
  >
    <button
      v-for="item in items"
      :key="keyOf(item)"
      type="button"
      :disabled="item.disabled"
      :aria-pressed="active === keyOf(item)"
      :tabindex="tabStop === keyOf(item) ? 0 : -1"
      class="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 border-none rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      :class="
        item.disabled
          ? 'bg-transparent text-text-disabled cursor-not-allowed'
          : active === keyOf(item)
            ? 'bg-bg-surface-hover text-text-primary cursor-pointer'
            : 'bg-transparent text-text-secondary cursor-pointer hover:text-text-primary'
      "
      @click="select(item)"
    >
      {{ item.label }}
    </button>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { moveFocus } from './utils/focus.js'

const props = defineProps({
  items: {
    type: Array,
    required: true
    // [{ label, value, disabled }]
  },
  /* 활성 항목의 value. value 가 없는 항목은 label 을 쓴다 */
  modelValue: { type: String, default: null },
  /* 메뉴 막대의 접근성 이름. 화면 낭독기가 무엇을 고르는 묶음인지 읽는다 */
  ariaLabel: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue'])

const root = ref(null)

const keyOf = (item) => item.value ?? item.label

const firstEnabled = props.items.find((i) => !i.disabled)
const active = ref(props.modelValue ?? (firstEnabled ? keyOf(firstEnabled) : null))

/* Tab 키로는 항목 하나에만 멈춘다(나머지는 방향키로 이동). 활성 항목이 없거나 비활성이면 첫 활성 항목에 멈춘다 */
const tabStop = computed(() => {
  const enabled = props.items.filter((i) => !i.disabled)
  const current = enabled.find((i) => keyOf(i) === active.value) ?? enabled[0]
  return current ? keyOf(current) : null
})

/* v-model 로 바깥에서 값을 바꾸면 따라간다 */
watch(
  () => props.modelValue,
  (value) => {
    if (value != null) active.value = value
  }
)

/*
 * 초기값 없이 쓰면 화면은 첫 활성 항목을 강조하지만 호출부 값은 null 로 남는다.
 * 값에 따라 화면을 바꾸는 호출부가 빈 화면을 보이지 않도록 강조된 값을 한 번 알려 맞춘다.
 */
onMounted(() => {
  if (props.modelValue == null && active.value != null) emit('update:modelValue', active.value)
})

function select(item) {
  if (item.disabled) return
  active.value = keyOf(item)
  emit('update:modelValue', keyOf(item))
}
</script>
