<template>
  <nav :aria-label="ariaLabel" class="font-sans">
    <ol class="m-0 p-0 list-none flex flex-wrap items-center gap-1 text-sm">
      <li v-for="(entry, i) in shown" :key="i" class="inline-flex items-center gap-1 min-w-0">
        <ChevronRight v-if="i > 0" aria-hidden="true" class="shrink-0 text-icon-muted" :size="14" :stroke-width="2" />
        <!-- 접힌 중간 항목. 누르면 전체 경로를 펼친다 -->
        <button
          v-if="entry.collapsed"
          type="button"
          :aria-label="expandLabel"
          class="inline-flex items-center justify-center h-6 px-1 border-none rounded-sm bg-transparent text-text-tertiary cursor-pointer hover:bg-bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring"
          @click="expanded = true"
        >
          <Ellipsis aria-hidden="true" :size="16" :stroke-width="2" />
        </button>
        <span v-else-if="entry.index === items.length - 1" aria-current="page" class="truncate font-medium text-text-primary">{{
          entry.item.label
        }}</span>
        <a
          v-else-if="entry.item.href"
          :href="entry.item.href"
          class="truncate rounded-sm text-text-tertiary no-underline underline-offset-2 transition-colors duration-(--duration-fast) ease-standard hover:text-text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring"
          @click="$emit('select', entry.item, $event)"
          >{{ entry.item.label }}</a
        >
        <span v-else class="truncate text-text-tertiary">{{ entry.item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ChevronRight, Ellipsis } from '@lucide/vue'

const props = defineProps({
  /* [{ label, href }] 마지막 항목이 현재 페이지다 */
  items: { type: Array, default: () => [] },
  /* 항목이 이보다 많으면 첫 항목과 마지막 몇 개만 두고 가운데를 접는다. 0 이면 접지 않는다 */
  maxItems: { type: Number, default: 0 },
  ariaLabel: { type: String, default: '현재 위치' },
  expandLabel: { type: String, default: '전체 경로 보기' }
})

defineEmits(['select'])

const expanded = ref(false)

const shown = computed(() => {
  const all = props.items.map((item, index) => ({ item, index }))
  if (expanded.value || !props.maxItems || all.length <= props.maxItems || props.maxItems < 3) return all
  /* 첫 항목, 접힘 표시, 마지막 (maxItems - 2)개 */
  return [all[0], { collapsed: true }, ...all.slice(all.length - (props.maxItems - 2))]
})
</script>
