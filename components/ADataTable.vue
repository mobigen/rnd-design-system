<template>
  <div
    ref="root"
    class="rounded-sm border border-border-default overflow-hidden font-sans"
    :role="selectable ? 'grid' : 'table'"
    :aria-multiselectable="isMultiple ? 'true' : undefined"
    @keydown="onGridKeydown"
  >
    <div
      role="row"
      class="grid gap-6 px-4 box-border items-center bg-table-header-bg border-b border-table-header-border"
      :class="densityClass"
      :style="{ gridTemplateColumns }"
    >
      <span v-if="isMultiple" role="columnheader" class="min-w-0 flex items-center">
        <ACheckbox
          :model-value="allSelected"
          :indeterminate="someSelected && !allSelected"
          :disabled="rows.length === 0"
          :aria-label="selectAllLabel"
          @update:model-value="onSelectAll"
        />
      </span>
      <span
        v-for="col in columns"
        :key="col.key"
        role="columnheader"
        :aria-sort="col.sortable ? ariaSort(col) : undefined"
        class="min-w-0 truncate text-xs text-table-header-text"
        :class="alignClass(col)"
      >
        <!-- 정렬 가능한 열은 머리 전체를 버튼으로 만든다. 상태는 columnheader 의 aria-sort 가 읽어 주므로 버튼 이름에는 열 이름만 둔다 -->
        <button
          v-if="col.sortable"
          type="button"
          class="inline-flex items-center gap-1 max-w-full p-0 border-none bg-transparent rounded-sm font-sans text-xs cursor-pointer hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          :class="sortDir(col) ? 'text-text-primary font-semibold' : 'text-table-header-text'"
          @click="toggleSort(col)"
        >
          <span class="truncate"
            ><slot :name="`header-${col.key}`" :column="col">{{ col.label }}</slot></span
          >
          <component :is="sortIcon(col)" aria-hidden="true" :size="14" class="shrink-0" :class="sortDir(col) ? '' : 'text-icon-disabled'" />
        </button>
        <slot v-else :name="`header-${col.key}`" :column="col">{{ col.label }}</slot>
      </span>
    </div>
    <div
      v-for="row in rows"
      :key="row.id"
      role="row"
      :tabindex="selectable ? (row.id === tabStop ? 0 : -1) : undefined"
      :aria-selected="selectable ? isSelected(row) : undefined"
      class="grid gap-6 px-4 box-border items-center border-b border-border-subtle last:border-b-0"
      :class="[
        densityClass,
        selectable
          ? [
              'cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring',
              isSelected(row) ? 'bg-bg-surface-selected' : 'hover:bg-bg-surface-hover'
            ]
          : ''
      ]"
      :style="{ gridTemplateColumns }"
      @click="onRowClick($event, row)"
      @focus="focusedId = row.id"
      @keydown.enter="onRowKey($event, row)"
      @keydown.space="onRowKey($event, row)"
    >
      <!-- 행 체크박스는 Tab 정지에서 뺀다. 키보드로는 행에서 Space 로 고르므로 행마다 Tab 이 멈추면 표 하나에 정지가 행 수만큼 늘어난다 -->
      <!-- 마우스로 체크박스를 눌러도 포커스는 행에 둔다. 체크박스에 포커스가 남으면 행 기준인 방향키 이동이 멈춘다 -->
      <span
        v-if="isMultiple"
        role="gridcell"
        class="min-w-0 flex items-center"
        @mousedown.prevent="$event.currentTarget.closest('[role=row]')?.focus()"
      >
        <ACheckbox
          :model-value="isSelected(row)"
          tabindex="-1"
          :aria-label="rowLabel(row)"
          @update:model-value="(checked) => setRow(row, checked)"
        />
      </span>
      <span
        v-for="col in columns"
        :key="col.key"
        :role="selectable ? 'gridcell' : 'cell'"
        class="min-w-0 text-sm text-text-primary"
        :class="[alignClass(col), col.wrap ? 'break-words' : 'truncate']"
        :title="cellTitle(row[col.key])"
      >
        <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">{{ row[col.key] }}</slot>
      </span>
    </div>
    <div v-if="rows.length === 0" role="row">
      <div
        :role="selectable ? 'gridcell' : 'cell'"
        :aria-colspan="columns.length + (isMultiple ? 1 : 0)"
        class="px-4 py-6 text-sm text-text-tertiary text-center"
      >
        <slot name="empty">{{ emptyText }}</slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ArrowUp, ArrowDown, ChevronsUpDown } from '@lucide/vue'
import { moveFocus } from './utils/focus.js'
import ACheckbox from './ACheckbox.vue'

const props = defineProps({
  columns: {
    type: Array,
    required: true
    // [{ key, label, width, align, wrap, sortable }] — width 는 grid 트랙 값('120px', '2fr'), align 은 'left' | 'right' | 'center', wrap 은 말줄임 대신 줄바꿈, sortable 은 열 머리를 눌러 정렬
  },
  rows: {
    type: Array,
    required: true
    // [{ id, ...cells }]
  },
  /* 선택된 행의 id. multiple 이면 id 배열이다 */
  modelValue: { type: [String, Number, Array], default: null },
  /* 켜면 여러 행을 고른다. 맨 앞에 체크박스 열이 생기고 v-model 은 id 배열이 된다. selectable 이 false 면 무시한다 */
  multiple: { type: Boolean, default: false },
  /* 헤더의 전체 선택 체크박스 접근성 이름 */
  selectAllLabel: { type: String, default: '전체 선택' },
  /* 행 체크박스 접근성 이름. 함수면 행을 받아 문구를 돌려준다 */
  rowSelectLabel: { type: [String, Function], default: '행 선택' },
  density: {
    type: String,
    default: 'comfortable',
    validator: (v) => ['compact', 'comfortable', 'spacious'].includes(v)
  },
  /* false 면 읽기 전용 표 — 행이 클릭·포커스 대상이 아니다 */
  selectable: { type: Boolean, default: true },
  /* 선택된 행을 다시 누르면 선택을 푼다(null 을 내보낸다). multiple 에서는 늘 토글이라 쓰이지 않는다 */
  deselectable: { type: Boolean, default: false },
  emptyText: { type: String, default: '데이터가 없습니다' },
  /* 지금 정렬 상태 { key, direction: 'asc' | 'desc' }. null 이면 정렬 표시가 없다. 표는 rows 를 직접 정렬하지 않고 v-model:sort 로 바뀐 값만 알린다 */
  sort: { type: Object, default: null }
})

const emit = defineEmits(['update:modelValue', 'update:sort'])

/* 행을 직접 정렬하지 않는 이유: 쪽 넘기기를 하면 rows 는 한 쪽 분량뿐이라 표 안에서 정렬하면 전체 순서가 틀린다. 정렬은 데이터를 가진 호출부(또는 서버)가 한다 */
function sortDir(col) {
  return props.sort?.key === col.key ? props.sort.direction : null
}
function ariaSort(col) {
  return { asc: 'ascending', desc: 'descending' }[sortDir(col)] ?? 'none'
}
function sortIcon(col) {
  return { asc: ArrowUp, desc: ArrowDown }[sortDir(col)] ?? ChevronsUpDown
}
/* 같은 열을 누를 때마다 오름차순, 내림차순, 정렬 해제 순으로 돈다. 다른 열을 누르면 그 열의 오름차순부터 시작한다 */
function toggleSort(col) {
  const dir = sortDir(col)
  emit('update:sort', dir === 'asc' ? { key: col.key, direction: 'desc' } : dir === 'desc' ? null : { key: col.key, direction: 'asc' })
}

const root = ref(null)
/* 방향키로 마지막에 머문 행 — Tab 으로 돌아왔을 때 그 행으로 들어가게 한다 */
const focusedId = ref(null)

/* 행 높이는 최소값이다. 한 줄 글, 배지, 작은 버튼까지는 밀도 높이 그대로이고,
   두 줄 셀이나 줄바꿈한 글은 행을 늘린다. 여백 + 배지 높이(26px) + 아래 테두리가 밀도 높이를 넘지 않게 맞춘다 */
const densityClass = computed(
  () =>
    ({
      compact: 'min-h-row-compact py-0.5',
      comfortable: 'min-h-row-comfortable py-1.5',
      spacious: 'min-h-row-spacious py-2.5'
    })[props.density]
)

/* 읽기 전용 표에 체크박스가 생기면 고를 수 없는 행을 고를 수 있는 것처럼 보이므로 selectable 이 false 면 multiple 을 무시한다 */
const isMultiple = computed(() => props.multiple && props.selectable)

/* multiple 인데 배열이 아닌 값(기본값 null 등)이 오면 아무것도 고르지 않은 것으로 본다 */
const selectedIds = computed(() => (isMultiple.value && Array.isArray(props.modelValue) ? props.modelValue : []))

function isSelected(row) {
  return isMultiple.value ? selectedIds.value.includes(row.id) : props.modelValue === row.id
}

const allSelected = computed(() => props.rows.length > 0 && props.rows.every(isSelected))
const someSelected = computed(() => props.rows.some(isSelected))

function rowLabel(row) {
  return typeof props.rowSelectLabel === 'function' ? props.rowSelectLabel(row) : props.rowSelectLabel
}

/* 체크박스 열은 체크박스 크기만큼 고정 폭으로 둔다. 열 사이 간격은 grid gap 이 맡는다 */
const gridTemplateColumns = computed(() => {
  const tracks = props.columns.map((c) => c.width || '1fr')
  if (isMultiple.value) tracks.unshift('var(--spacing-icon-sm)')
  return tracks.join(' ')
})

function alignClass(col) {
  return { left: 'text-left', right: 'text-right', center: 'text-center' }[col.align] ?? ''
}

/* Tab 으로는 표에 한 번만 멈춘다 — 마지막에 머문 행, 선택된 행, 첫 행 순 */
const tabStop = computed(() => {
  const has = (id) => id != null && props.rows.some((r) => r.id === id)
  if (has(focusedId.value)) return focusedId.value
  const selected = isMultiple.value ? props.rows.find(isSelected)?.id : props.modelValue
  if (has(selected)) return selected
  return props.rows[0]?.id
})

/* 말줄임으로 잘린 내용을 마우스를 올려 볼 수 있게 한다 */
function cellTitle(value) {
  return value == null || typeof value === 'object' ? undefined : String(value)
}

/* 셀 슬롯 안의 버튼·링크·입력을 누른 것은 그 요소의 동작이지 행 선택이 아니다 */
function onRowClick(e, row) {
  const hit = e.target.closest?.('button, a, input, select, textarea, label, [role=button], [role=checkbox]')
  if (hit && e.currentTarget.contains(hit)) return
  select(row)
}

function select(row) {
  if (!props.selectable) return
  if (isMultiple.value) return setRow(row, !isSelected(row))
  emit('update:modelValue', props.deselectable && props.modelValue === row.id ? null : row.id)
}

/* 새 배열을 내보낸다. 호출부 배열을 직접 바꾸면 v-model 없이 넘긴 값도 몰래 바뀐다 */
function setRow(row, checked) {
  const rest = selectedIds.value.filter((id) => id !== row.id)
  emit('update:modelValue', checked ? [...rest, row.id] : rest)
  /* 체크박스를 눌러 고른 행도 Tab 으로 돌아왔을 때 들어갈 행이 되게 한다 */
  focusedId.value = row.id
}

/* 지금 rows 에 있는 행만 넣고 뺀다. 다른 쪽에서 고른 id 는 그대로 둬야 쪽을 넘겨도 선택이 유지된다 */
function onSelectAll(checked) {
  const ids = props.rows.map((r) => r.id)
  const rest = selectedIds.value.filter((id) => !ids.includes(id))
  emit('update:modelValue', checked ? [...rest, ...ids] : rest)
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
