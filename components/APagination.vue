<template>
  <div class="flex items-center justify-between gap-4 font-sans">
    <div class="flex gap-2">
      <button
        type="button"
        class="flex items-center gap-1.5 h-control-md px-3.5 border border-border-default rounded-md bg-bg-surface text-text-primary text-sm font-medium cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-none focus-visible:ring-2! focus-visible:ring-focus-ring disabled:text-text-disabled disabled:cursor-not-allowed disabled:bg-bg-disabled disabled:hover:bg-bg-disabled"
        :disabled="page <= 1"
        @click="$emit('update:page', page - 1)"
      >
        <ChevronLeft aria-hidden="true" :size="14" :stroke-width="2" />
        {{ prevLabel }}
      </button>
      <button
        type="button"
        class="flex items-center gap-1.5 h-control-md px-3.5 border border-border-default rounded-md bg-bg-surface text-text-primary text-sm font-medium cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-none focus-visible:ring-2! focus-visible:ring-focus-ring disabled:text-text-disabled disabled:cursor-not-allowed disabled:bg-bg-disabled disabled:hover:bg-bg-disabled"
        :disabled="page >= resolvedPageCount"
        @click="$emit('update:page', page + 1)"
      >
        {{ nextLabel }}
        <ChevronRight aria-hidden="true" :size="14" :stroke-width="2" />
      </button>
    </div>
    <div class="flex items-center gap-4">
      <div class="relative flex items-center">
        <select
          class="appearance-none h-control-md pl-3 pr-7 border border-border-default rounded-md text-sm text-text-primary bg-bg-surface focus-visible:outline-none focus-visible:ring-2! focus-visible:ring-focus-ring"
          :aria-label="perPageLabel"
          :value="perPage"
          @change="$emit('update:perPage', Number($event.target.value))"
        >
          <option v-for="n in perPageOptions" :key="n" :value="n">{{ perPageText(n) }}</option>
        </select>
        <ChevronDown aria-hidden="true" class="absolute right-2 text-icon-default pointer-events-none" :size="14" :stroke-width="2" />
      </div>
      <span class="text-sm text-text-secondary">{{ pageText(page, resolvedPageCount) }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed, watch } from 'vue'
import { ChevronLeft, ChevronRight, ChevronDown } from '@lucide/vue'

const props = defineProps({
  page: { type: Number, required: true },
  /* 전체 페이지 수. 넘기지 않으면 total 로 계산한다 */
  pageCount: { type: Number, default: undefined },
  /* 전체 항목 수 — pageCount 대신 넘기면 Math.ceil(total / perPage) 로 페이지 수를 구한다 */
  total: { type: Number, default: undefined },
  perPage: { type: Number, default: 10 },
  perPageOptions: { type: Array, default: () => [10, 20, 50] },
  /* 페이지당 개수 선택 상자의 접근성 이름 */
  perPageLabel: { type: String, default: 'Rows per page' },
  prevLabel: { type: String, default: 'Previous' },
  nextLabel: { type: String, default: 'Next' },
  /* 문구를 만드는 함수 — 다른 언어로 바꿀 때 넘긴다 */
  perPageText: { type: Function, default: (n) => `${n} per page` },
  pageText: { type: Function, default: (page, pageCount) => `Page ${page} of ${pageCount}` }
})

const emit = defineEmits(['update:page', 'update:perPage'])

const resolvedPageCount = computed(() => {
  if (props.pageCount != null) return props.pageCount
  if (props.total != null && props.perPage > 0) return Math.max(1, Math.ceil(props.total / props.perPage))
  return 1
})

/* 페이지당 개수를 늘리거나 항목이 줄어 페이지 수가 줄면, 없는 페이지에 남지 않도록 마지막 페이지로 옮긴다 */
watch([() => props.perPage, resolvedPageCount], () => {
  if (props.page > resolvedPageCount.value) emit('update:page', resolvedPageCount.value)
})
</script>
