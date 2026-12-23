<template>
  <div class="bg-bg-surface border border-border-default rounded-lg shadow-elevation-2 font-sans" :style="{ width }">
    <input
      ref="inputEl"
      v-model="query"
      role="combobox"
      aria-expanded="true"
      aria-autocomplete="list"
      :aria-label="ariaLabel || placeholder"
      :aria-controls="listId"
      :aria-activedescendant="filtered[highlighted] ? `${listId}-${highlighted}` : undefined"
      class="block box-border w-full p-4 border-b border-border-subtle text-sm text-text-primary outline-none placeholder:text-text-tertiary"
      :placeholder="placeholder"
      @keydown.down.prevent="move(1)"
      @keydown.up.prevent="move(-1)"
      @keydown.enter.prevent="select(filtered[highlighted])"
    />
    <div class="flex flex-col px-1.5 pb-1.5" :class="groupLabel ? '' : 'pt-1.5'">
      <div v-if="groupLabel" class="text-2xs text-text-tertiary px-2 pt-2 pb-1">{{ groupLabel }}</div>
      <div :id="listId" ref="listEl" role="listbox" class="flex flex-col overflow-y-auto" :style="{ maxHeight }">
        <div
          v-for="(item, i) in filtered"
          :id="`${listId}-${i}`"
          :key="item.label"
          role="option"
          :aria-selected="highlighted === i"
          :aria-disabled="item.disabled || undefined"
          class="flex items-center justify-between gap-3 p-2 rounded-sm text-sm"
          :class="
            item.disabled
              ? 'text-text-disabled cursor-not-allowed'
              : ['text-text-primary cursor-pointer', highlighted === i ? 'bg-bg-surface-hover' : '']
          "
          @mouseenter="item.disabled || (highlighted = i)"
          @click="select(item)"
        >
          <slot name="item" :item="item" :active="highlighted === i">
            <span class="flex items-center gap-2 min-w-0">
              <component
                :is="item.icon"
                v-if="item.icon"
                aria-hidden="true"
                class="shrink-0"
                :class="item.disabled ? '' : 'text-icon-default'"
                :size="16"
                :stroke-width="2"
              />
              <span class="truncate">{{ item.label }}</span>
            </span>
            <span v-if="item.hint" class="text-2xs text-text-tertiary shrink-0">{{ item.hint }}</span>
          </slot>
        </div>
      </div>
      <div v-if="filtered.length === 0" class="px-2 py-3 text-sm text-text-tertiary text-center" role="status">{{ emptyText }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, useId } from 'vue'

const props = defineProps({
  placeholder: { type: String, default: '명령이나 검색어를 입력하세요' },
  groupLabel: { type: String, default: '' },
  items: {
    type: Array,
    required: true
    // [{ label, hint, disabled, icon }]
  },
  width: { type: String, default: '340px' },
  limit: { type: Number, default: 0 },
  emptyText: { type: String, default: '결과 없음' },
  /* 입력창의 접근성 이름. 없으면 placeholder 를 쓴다 */
  ariaLabel: { type: String, default: '' },
  /* 목록 최대 높이(CSS 값). 넘치면 목록 안에서 스크롤한다 */
  maxHeight: { type: String, default: '320px' }
})

const emit = defineEmits(['select'])

const query = ref('')
const filtered = computed(() => {
  const q = query.value.toLowerCase()
  const hits = props.items.filter((item) => item.label.toLowerCase().includes(q))
  return props.limit > 0 ? hits.slice(0, props.limit) : hits
})

/* 강조는 고를 수 있는 첫 항목에서 시작한다. 모두 비활성이면 0 */
function firstEnabled() {
  const i = filtered.value.findIndex((item) => !item.disabled)
  return i < 0 ? 0 : i
}
const highlighted = ref(firstEnabled())

const listId = useId()
const inputEl = ref(null)
const listEl = ref(null)

watch(filtered, () => {
  highlighted.value = firstEnabled()
})

/* 비활성 항목은 건너뛴다. 고를 수 있는 항목이 없으면 그대로 둔다 */
function move(delta) {
  const n = filtered.value.length
  if (!n) return
  let next = highlighted.value
  for (let step = 0; step < n; step++) {
    next = (next + delta + n) % n
    if (!filtered.value[next].disabled) break
  }
  if (filtered.value[next].disabled) return
  highlighted.value = next
  nextTick(() => {
    listEl.value?.children[highlighted.value]?.scrollIntoView({ block: 'nearest' })
  })
}

function select(item) {
  if (!item || item.disabled) return
  emit('select', item)
}

function focus() {
  inputEl.value?.focus()
}
function reset() {
  query.value = ''
  highlighted.value = firstEnabled()
}
defineExpose({ focus, reset })
</script>
