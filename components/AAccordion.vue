<template>
  <div class="flex flex-col font-sans">
    <div v-for="(item, i) in items" :key="i" class="border-b border-border-subtle">
      <button
        :id="`${id}-header-${i}`"
        type="button"
        class="flex justify-between items-center gap-4 w-full box-border px-4 py-4 bg-transparent border-none text-left text-base font-medium cursor-pointer transition-colors duration-(--duration-fast) hover:bg-bg-surface-hover-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
        :class="isOpen(i) ? 'text-action-primary' : 'text-text-primary'"
        :aria-expanded="isOpen(i)"
        :aria-controls="`${id}-panel-${i}`"
        @click="toggle(i)"
      >
        <!-- 열린 항목은 제목을 주 색으로 바꿔 지금 읽는 항목을 표시한다 -->
        <span class="flex items-baseline gap-3 min-w-0">
          <span v-if="marker" aria-hidden="true" class="shrink-0 w-4 font-semibold text-action-primary">{{ marker }}</span>
          <span class="min-w-0">
            <slot name="title" :item="item" :index="i" :open="isOpen(i)">{{ item.title }}</slot>
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          class="shrink-0 transition-transform duration-(--duration-base) ease-standard"
          :class="isOpen(i) ? 'rotate-180 text-action-primary' : 'text-icon-muted'"
          :size="16"
          :stroke-width="2"
        />
      </button>
      <div
        :id="`${id}-panel-${i}`"
        role="region"
        :aria-labelledby="`${id}-header-${i}`"
        :inert="!isOpen(i)"
        class="grid transition-[grid-template-rows] duration-(--duration-base) ease-standard"
        :class="isOpen(i) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      >
        <div class="overflow-hidden">
          <!-- 내용은 옅은 주 색 면에 두어 열린 제목과 한 덩어리로 보이게 한다. 회색 바탕 위에서도 보이도록 회색 대신 주 색 면을 쓴다.
               marker 가 있으면 왼쪽 여백(px-4 + 표시 w-4 + gap-3 = pl-11)으로 제목 글자 시작에 맞춘다 -->
          <div class="py-4 pr-4 bg-bg-surface-selected text-sm leading-relaxed text-text-secondary" :class="marker ? 'pl-11' : 'pl-4'">
            <slot name="content" :item="item" :index="i">{{ item.content }}</slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, useId } from 'vue'
import { ChevronDown } from '@lucide/vue'

const props = defineProps({
  items: {
    type: Array,
    required: true
    // [{ title: string, content: string }]
  },
  /* 여러 항목을 동시에 열 수 있게 한다 */
  multiple: { type: Boolean, default: false },
  /* 열린 항목 인덱스 — multiple 이면 배열, 아니면 숫자(-1 은 모두 닫힘). 넘기지 않으면 내부 상태로 동작한다 */
  modelValue: { type: [Number, Array], default: undefined },
  /* v-model 없이 쓸 때 처음에 열어 둘 인덱스(숫자 또는 배열) */
  defaultOpen: { type: [Number, Array], default: -1 },
  /* 제목 앞에 주 색으로 붙일 짧은 표시(예: FAQ 의 'Q'). 화면 낭독기는 읽지 않는다 */
  marker: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue'])

const id = useId()

/* 숫자·배열 어느 쪽으로 받아도 안에서는 인덱스 배열로 다룬다 */
function toList(value) {
  if (Array.isArray(value)) return value
  return typeof value === 'number' && value >= 0 ? [value] : []
}

const inner = ref(toList(props.defaultOpen))
/* multiple 이 아닌데 배열로 여러 개가 들어오면 첫 값만 쓴다 */
const openList = computed(() => {
  const list = props.modelValue !== undefined ? toList(props.modelValue) : inner.value
  return props.multiple ? list : list.slice(0, 1)
})

function isOpen(i) {
  return openList.value.includes(i)
}

function toggle(i) {
  let next
  if (props.multiple) next = isOpen(i) ? openList.value.filter((v) => v !== i) : [...openList.value, i]
  else next = isOpen(i) ? [] : [i]
  inner.value = next
  emit('update:modelValue', props.multiple ? next : (next[0] ?? -1))
}
</script>
