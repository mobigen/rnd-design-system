<template>
  <div
    ref="root"
    class="rounded-sm border border-border-default overflow-hidden font-sans"
    :role="selectable ? 'grid' : 'table'"
    @keydown="onGridKeydown"
  >
    <div
      role="row"
      class="grid gap-6 px-4 box-border items-center bg-table-header-bg border-b border-table-header-border"
      :class="densityClass"
      :style="{ gridTemplateColumns }"
    >
      <span
        v-for="col in columns"
        :key="col.key"
        role="columnheader"
        class="min-w-0 truncate text-xs text-table-header-text"
        :class="alignClass(col)"
      >
        <slot :name="`header-${col.key}`" :column="col">{{ col.label }}</slot>
      </span>
    </div>
    <div
      v-for="row in rows"
      :key="row.id"
      role="row"
      :tabindex="selectable ? (row.id === tabStop ? 0 : -1) : undefined"
      :aria-selected="selectable ? modelValue === row.id : undefined"
      class="grid gap-6 px-4 box-border items-center border-b border-border-default last:border-b-0"
      :class="[
        densityClass,
        selectable
          ? [
              'cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring',
              modelValue === row.id ? 'bg-bg-surface-selected' : 'hover:bg-bg-surface-hover'
            ]
          : ''
      ]"
      :style="{ gridTemplateColumns }"
      @click="onRowClick($event, row)"
      @focus="focusedId = row.id"
      @keydown.enter="onRowKey($event, row)"
      @keydown.space="onRowKey($event, row)"
    >
      <span
        v-for="col in columns"
        :key="col.key"
        :role="selectable ? 'gridcell' : 'cell'"
        class="min-w-0 truncate text-sm text-text-primary"
        :class="alignClass(col)"
        :title="cellTitle(row[col.key])"
      >
        <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">{{ row[col.key] }}</slot>
      </span>
    </div>
    <div v-if="rows.length === 0" role="row">
      <div :role="selectable ? 'gridcell' : 'cell'" :aria-colspan="columns.length" class="px-4 py-6 text-sm text-text-tertiary text-center">
        <slot name="empty">{{ emptyText }}</slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { moveFocus } from './utils/focus.js'

const props = defineProps({
  columns: {
    type: Array,
    required: true
    // [{ key, label, width, align }] — width 는 grid 트랙 값('120px', '2fr'), align 은 'left' | 'right' | 'center'
  },
  rows: {
    type: Array,
    required: true
    // [{ id, ...cells }]
  },
  modelValue: { type: [String, Number], default: null },
  density: {
    type: String,
    default: 'comfortable',
    validator: (v) => ['compact', 'comfortable', 'spacious'].includes(v)
  },
  /* false 면 읽기 전용 표 — 행이 클릭·포커스 대상이 아니다 */
  selectable: { type: Boolean, default: true },
  /* 선택된 행을 다시 누르면 선택을 푼다(null 을 내보낸다) */
  deselectable: { type: Boolean, default: false },
  emptyText: { type: String, default: '데이터가 없습니다' }
})

const emit = defineEmits(['update:modelValue'])

const root = ref(null)
/* 방향키로 마지막에 머문 행 — Tab 으로 돌아왔을 때 그 행으로 들어가게 한다 */
const focusedId = ref(null)

/* 좁은 밀도에서는 세로 여백도 줄여야 글자가 행 높이 안에 들어온다 */
const densityClass = computed(
  () =>
    ({
      compact: 'h-row-compact py-1.5',
      comfortable: 'h-row-comfortable py-3',
      spacious: 'h-row-spacious py-3'
    })[props.density]
)

const gridTemplateColumns = computed(() => props.columns.map((c) => c.width || '1fr').join(' '))

function alignClass(col) {
  return { left: 'text-left', right: 'text-right', center: 'text-center' }[col.align] ?? ''
}

/* Tab 으로는 표에 한 번만 멈춘다 — 마지막에 머문 행, 선택된 행, 첫 행 순 */
const tabStop = computed(() => {
  const has = (id) => id != null && props.rows.some((r) => r.id === id)
  if (has(focusedId.value)) return focusedId.value
  if (has(props.modelValue)) return props.modelValue
  return props.rows[0]?.id
})

/* 말줄임으로 잘린 내용을 마우스를 올려 볼 수 있게 한다 */
function cellTitle(value) {
  return value == null || typeof value === 'object' ? undefined : String(value)
}

/* 셀 슬롯 안의 버튼·링크·입력을 누른 것은 그 요소의 동작이지 행 선택이 아니다 */
function onRowClick(e, row) {
  const hit = e.target.closest?.('button, a, input, select, textarea, [role=button]')
  if (hit && e.currentTarget.contains(hit)) return
  select(row)
}

function select(row) {
  if (!props.selectable) return
  emit('update:modelValue', props.deselectable && props.modelValue === row.id ? null : row.id)
}

/* 셀 슬롯 안의 버튼·입력에서 올라온 키는 건드리지 않는다 */
function onRowKey(e, row) {
  if (!props.selectable || e.target !== e.currentTarget) return
  e.preventDefault()
  select(row)
}
function onGridKeydown(e) {
  if (!props.selectable || e.target.getAttribute?.('role') !== 'row') return
  moveFocus(e, root.value, '[role=row][tabindex]')
}
</script>
