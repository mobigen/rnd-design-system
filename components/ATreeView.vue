<template>
  <!-- 펼쳐진 노드만 한 줄씩 그린다. 계층은 aria-level 과 들여쓰기로 나타낸다 -->
  <ul
    ref="root"
    role="tree"
    :aria-label="ariaLabel || undefined"
    :aria-multiselectable="checkable || undefined"
    class="m-0 p-0 list-none flex flex-col gap-0.5 font-sans"
    @keydown="onKeydown"
  >
    <li
      v-for="row in rows"
      :key="row.node.id"
      role="treeitem"
      :data-id="row.node.id"
      :aria-level="row.level + 1"
      :aria-setsize="row.setSize"
      :aria-posinset="row.posInSet"
      :aria-expanded="row.hasChildren ? isExpanded(row.node.id) : undefined"
      :aria-selected="checkable ? undefined : row.node.id === modelValue"
      :aria-current="checkable && row.node.id === modelValue ? 'true' : undefined"
      :aria-checked="checkable ? ariaChecked(checkState(row.node)) : undefined"
      :aria-disabled="row.node.disabled || undefined"
      :aria-busy="row.node.loading || undefined"
      :tabindex="row.node.id === focusId ? 0 : -1"
      class="group flex items-center gap-1 h-row-compact pr-2 rounded-md text-sm outline-none select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
      :class="
        row.node.disabled
          ? 'text-text-disabled cursor-not-allowed'
          : row.node.id === modelValue
            ? 'bg-bg-surface-selected text-link font-medium cursor-pointer'
            : 'text-text-primary cursor-pointer hover:bg-bg-surface-hover'
      "
      :style="{ paddingLeft: `${row.level * indent + 4}px` }"
      @click="onRowClick(row)"
    >
      <!-- 펼침 화살표. 자식이 없으면 같은 폭의 빈칸으로 줄을 맞춘다. 하위 항목을 불러오는 동안에는 같은 자리에 스피너를 보인다 -->
      <span
        class="inline-flex items-center justify-center w-5 h-5 shrink-0 rounded-sm"
        :class="row.hasChildren && !row.node.disabled ? 'hover:bg-bg-surface-hover' : ''"
        @click.stop="row.hasChildren && !row.node.disabled && toggle(row.node)"
      >
        <ASpinner v-if="row.node.loading" size="sm" :label="loadingLabel" />
        <ChevronRight
          v-else-if="row.hasChildren"
          aria-hidden="true"
          class="text-icon-muted transition-transform duration-(--duration-fast) ease-standard"
          :class="{ 'rotate-90': isExpanded(row.node.id) }"
          :size="14"
          :stroke-width="2"
        />
      </span>
      <!-- 체크 상태는 treeitem 의 aria-checked 로 알리고, 여기서는 모양만 그린다 -->
      <span
        v-if="checkable"
        aria-hidden="true"
        class="w-icon-sm h-icon-sm mr-1 rounded-sm inline-flex items-center justify-center border shrink-0 transition-[background,border-color] duration-(--duration-fast) ease-standard"
        :class="
          row.node.disabled
            ? 'bg-bg-disabled border-border-disabled text-text-disabled'
            : checkState(row.node) !== false
              ? 'bg-action-primary border-action-primary text-text-inverse'
              : 'bg-bg-surface border-border-strong text-transparent'
        "
        @click.stop="onCheckClick(row)"
      >
        <Minus v-if="checkState(row.node) === 'mixed'" :size="11" :stroke-width="2.5" />
        <Check v-else-if="checkState(row.node)" :size="11" :stroke-width="2.5" />
      </span>
      <template v-if="showIcons">
        <component
          :is="row.node.icon || (row.hasChildren ? (isExpanded(row.node.id) ? FolderOpen : Folder) : File)"
          aria-hidden="true"
          class="shrink-0"
          :class="row.node.disabled ? 'text-icon-disabled' : 'text-icon-default'"
          :size="16"
          :stroke-width="1.75"
        />
      </template>
      <span class="min-w-0 truncate">{{ row.node.label }}</span>
      <span class="ml-auto pl-2 flex items-center gap-1 shrink-0">
        <span v-if="row.node.count != null" class="text-xs text-text-tertiary tabular-nums">{{ row.node.count }}</span>
        <!-- 줄 오른쪽 동작 버튼. 마우스를 올리거나 포커스가 있거나 선택된 줄에서만 보인다 -->
        <span
          v-if="$slots.actions && !row.node.disabled"
          class="tree-actions flex items-center gap-0.5"
          :class="{ 'is-visible': row.node.id === modelValue }"
          @click.stop
          @keydown.stop
        >
          <slot name="actions" :node="row.node" :level="row.level" />
        </span>
      </span>
    </li>
  </ul>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { Check, ChevronRight, File, Folder, FolderOpen, Minus } from '@lucide/vue'
import ASpinner from './ASpinner.vue'

const props = defineProps({
  /* [{ id, label, children, hasChildren, loading, icon, count, disabled }] */
  items: { type: Array, default: () => [] },
  /* 선택된 노드의 id */
  modelValue: { type: [String, Number], default: null },
  /* 펼쳐진 노드의 id 목록 (v-model:expanded) */
  expanded: { type: Array, default: () => [] },
  /* 참이면 폴더·파일 아이콘을 보인다. 노드의 icon 이 있으면 그 아이콘을 쓴다 */
  showIcons: { type: Boolean, default: true },
  /* 참이면 줄마다 체크박스를 보인다. 상위 노드를 체크하면 하위 노드가 모두 함께 체크된다 */
  checkable: { type: Boolean, default: false },
  /* 체크된 끝 노드(자식이 없는 노드)의 id 목록 (v-model:checked). 상위 노드의 상태는 하위 노드로 정해진다 */
  checked: { type: Array, default: () => [] },
  /* 한 단계 들여쓰기 폭(px) */
  indent: { type: Number, default: 20 },
  ariaLabel: { type: String, default: '' },
  /* 노드의 loading 이 참일 때 스피너가 보조기기에 읽어 주는 글 */
  loadingLabel: { type: String, default: '하위 항목 불러오는 중' }
})

const emit = defineEmits(['update:modelValue', 'update:expanded', 'update:checked', 'select', 'expand'])

const isExpanded = (id) => props.expanded.includes(id)

/* 펼쳐진 노드를 따라 내려가며 화면에 보일 줄 목록을 만든다 */
const rows = computed(() => {
  const out = []
  const walk = (nodes, level, parent) => {
    nodes.forEach((node, i) => {
      /* 하위 항목을 펼칠 때 불러오는 노드는 children 이 아직 비어 있어도 hasChildren 으로 펼침 화살표를 보인다 */
      const hasChildren = node.hasChildren ?? (Array.isArray(node.children) && node.children.length > 0)
      out.push({ node, level, parent, hasChildren, setSize: nodes.length, posInSet: i + 1 })
      if (hasChildren && isExpanded(node.id) && node.children?.length) walk(node.children, level + 1, node.id)
    })
  }
  walk(props.items, 0, null)
  return out
})

/* Tab 으로 들어왔을 때 머무를 노드. 선택된 노드가 보이면 그 노드, 아니면 첫 노드 */
const focusId = ref(null)
watch(
  [rows, () => props.modelValue],
  () => {
    const ids = rows.value.map((r) => r.node.id)
    if (ids.includes(focusId.value)) return
    focusId.value = ids.includes(props.modelValue) ? props.modelValue : (ids[0] ?? null)
  },
  { immediate: true }
)

/* 노드 아래 끝 노드 중 비활성이 아닌 것 */
function leavesOf(node) {
  if (!node.children?.length) return node.disabled ? [] : [node]
  return node.disabled ? [] : node.children.flatMap(leavesOf)
}
/* true, false, 또는 일부만 체크된 'mixed' */
function checkState(node) {
  const leaves = leavesOf(node)
  if (!leaves.length) return props.checked.includes(node.id)
  const n = leaves.filter((l) => props.checked.includes(l.id)).length
  return n === 0 ? false : n === leaves.length ? true : 'mixed'
}
const ariaChecked = (state) => (state === 'mixed' ? 'mixed' : String(state))

function toggleCheck(node) {
  if (node.disabled) return
  const ids = leavesOf(node).map((l) => l.id)
  const turnOn = checkState(node) !== true
  const rest = props.checked.filter((id) => !ids.includes(id))
  emit('update:checked', turnOn ? [...rest, ...ids] : rest)
}
function onCheckClick(row) {
  focusId.value = row.node.id
  toggleCheck(row.node)
}

/* 펼칠 때만 expand 를 보내 호출부가 그 시점에 하위 항목을 불러올 수 있게 한다 */
function toggle(node) {
  const id = node.id
  if (isExpanded(id)) {
    emit(
      'update:expanded',
      props.expanded.filter((x) => x !== id)
    )
    return
  }
  emit('update:expanded', [...props.expanded, id])
  emit('expand', node)
}

function select(row) {
  if (row.node.disabled) return
  emit('update:modelValue', row.node.id)
  emit('select', row.node)
}

function onRowClick(row) {
  focusId.value = row.node.id
  select(row)
}

const root = ref(null)
function focusRow(id) {
  focusId.value = id
  nextTick(() => root.value?.querySelector(`[data-id="${CSS.escape(String(id))}"]`)?.focus())
}

/* WAI-ARIA 트리 패턴의 키보드 동작 */
function onKeydown(e) {
  const list = rows.value
  const i = list.findIndex((r) => r.node.id === focusId.value)
  if (i < 0) return
  const row = list[i]
  const handled = () => e.preventDefault()
  switch (e.key) {
    case 'ArrowDown':
      handled()
      if (i < list.length - 1) focusRow(list[i + 1].node.id)
      break
    case 'ArrowUp':
      handled()
      if (i > 0) focusRow(list[i - 1].node.id)
      break
    case 'ArrowRight':
      handled()
      if (!row.hasChildren || row.node.disabled) break
      if (!isExpanded(row.node.id)) toggle(row.node)
      /* 아직 불러오지 않아 하위 줄이 없으면 다음 형제로 넘어가지 않고 그 자리에 머문다 */
      else if (list[i + 1]?.parent === row.node.id) focusRow(list[i + 1].node.id)
      break
    case 'ArrowLeft':
      handled()
      if (row.hasChildren && isExpanded(row.node.id)) toggle(row.node)
      else if (row.parent != null) focusRow(row.parent)
      break
    case 'Home':
      handled()
      focusRow(list[0].node.id)
      break
    case 'End':
      handled()
      focusRow(list[list.length - 1].node.id)
      break
    case 'Enter':
      handled()
      select(row)
      break
    case ' ':
      /* 체크박스가 있으면 Space 는 체크, 없으면 선택 */
      handled()
      if (props.checkable) toggleCheck(row.node)
      else select(row)
      break
  }
}
</script>

<style scoped>
.tree-actions {
  opacity: 0;
  transition: opacity var(--duration-fast) var(--easing-standard);
}
.group:hover .tree-actions,
.group:focus-within .tree-actions,
.tree-actions.is-visible {
  opacity: 1;
}
/* 마우스가 없는 터치 화면에서는 항상 보인다 */
@media (hover: none) {
  .tree-actions {
    opacity: 1;
  }
}
</style>
