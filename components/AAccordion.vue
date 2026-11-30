<template>
  <div class="flex flex-col font-sans">
    <div v-for="(item, i) in items" :key="i" class="border-b border-border-default">
      <button
        :id="`${id}-header-${i}`"
        type="button"
        class="flex justify-between items-center w-full box-border py-3 text-base font-medium text-text-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        :aria-expanded="isOpen(i)"
        :aria-controls="`${id}-panel-${i}`"
        @click="toggle(i)"
      >
        <span>
          <slot name="title" :item="item" :index="i" :open="isOpen(i)">{{ item.title }}</slot>
        </span>
        <ChevronDown
          aria-hidden="true"
          class="transition-transform duration-(--duration-base) ease-standard"
          :class="{ 'rotate-180': isOpen(i) }"
          :size="14"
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
          <div class="pb-3 text-sm text-text-tertiary">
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
  defaultOpen: { type: [Number, Array], default: -1 }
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
