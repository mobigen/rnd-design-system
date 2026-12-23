<template>
  <dl class="m-0 grid gap-x-8" :class="[COLS[columns], layout === 'vertical' ? 'gap-y-6' : 'gap-y-3']">
    <div
      v-for="(item, i) in items"
      :key="item.key ?? item.label ?? i"
      class="flex min-w-0"
      :class="layout === 'vertical' ? 'flex-col gap-1' : 'items-baseline gap-4'"
      :style="item.span > 1 ? { gridColumn: `span ${Math.min(item.span, columns)} / span ${Math.min(item.span, columns)}` } : undefined"
    >
      <dt class="text-sm text-text-secondary" :class="layout === 'horizontal' ? 'w-28 shrink-0' : ''">{{ item.label }}</dt>
      <dd
        class="m-0 min-w-0 break-words"
        :class="[
          layout === 'vertical' ? 'text-base' : 'text-sm',
          isEmpty(item.value) && !$slots.value ? 'text-text-tertiary' : 'text-text-primary'
        ]"
      >
        <!-- 배지, 링크처럼 글자가 아닌 값은 value 슬롯으로 그린다 -->
        <slot name="value" :item="item">{{ isEmpty(item.value) ? emptyText : item.value }}</slot>
      </dd>
    </div>
  </dl>
</template>

<script setup>
defineProps({
  /* { label, value, key?, span? } 배열. span 은 이 항목이 차지할 열 수다 */
  items: { type: Array, required: true },
  /* 한 줄에 놓을 항목 수 */
  columns: {
    type: Number,
    default: 2,
    validator: (v) => [1, 2, 3, 4].includes(v)
  },
  /* horizontal 은 라벨 왼쪽, 값 오른쪽. vertical 은 라벨 위, 값 아래 */
  layout: {
    type: String,
    default: 'horizontal',
    validator: (v) => ['horizontal', 'vertical'].includes(v)
  },
  /* 값이 비었을 때 보일 글자 */
  emptyText: { type: String, default: '-' }
})

// Tailwind 가 클래스를 찾을 수 있도록 열 수마다 클래스를 그대로 적는다
const COLS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' }

const isEmpty = (v) => v === null || v === undefined || v === ''
</script>
