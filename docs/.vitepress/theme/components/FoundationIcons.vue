<template>
  <div class="my-6">
    <div v-if="kind === 'size'" class="flex flex-wrap items-end gap-8">
      <div v-for="t in sizes" :key="t.name" class="flex flex-col items-start gap-2">
        <div class="flex items-center justify-center w-14 h-14 rounded-md border border-border-default bg-bg-surface">
          <Search aria-hidden="true" class="text-icon-default" :size="parseInt(t.value)" :stroke-width="2" />
        </div>
        <code class="text-2xs!">--{{ t.name }}</code>
        <span class="text-2xs text-text-tertiary">{{ t.value }}</span>
      </div>
    </div>

    <div v-else-if="kind === 'color'" class="flex flex-wrap gap-8">
      <div v-for="c in colorList" :key="c" class="flex flex-col items-start gap-2">
        <div class="flex items-center justify-center w-14 h-14 rounded-md border border-border-default bg-bg-surface">
          <Folder aria-hidden="true" :size="20" :stroke-width="2" :style="{ color: `var(--${c})` }" />
        </div>
        <code class="text-2xs!">text-{{ c.replace('color-', '') }}</code>
      </div>
    </div>

    <div v-else class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
      <div
        v-for="i in used"
        :key="i.name"
        class="flex flex-col items-center gap-2 py-4 px-1 rounded-md border border-border-default bg-bg-surface"
      >
        <component :is="i.icon" aria-hidden="true" class="text-icon-default" :size="20" :stroke-width="2" />
        <code class="text-2xs! text-center break-all">{{ i.name }}</code>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * tokens/iconography.json 을 직접 읽어 그린다. 아이콘 목록은 컴포넌트가 실제로 쓰는 Lucide 아이콘이다.
 */
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  CircleCheck,
  CircleX,
  Copy,
  Ellipsis,
  File,
  FileText,
  Folder,
  FolderOpen,
  LoaderCircle,
  Minus,
  Search,
  TriangleAlert,
  Upload,
  User
} from '@lucide/vue'
import iconography from '../../../../tokens/iconography.json'

defineProps({ kind: { type: String, required: true } }) // size | color | set

const sizes = Object.entries(iconography.tokens)
  .filter(([name]) => name.startsWith('icon-size-'))
  .map(([name, t]) => ({ name, value: t.value }))

const colorList = ['color-icon-default', 'color-icon-muted', 'color-icon-disabled']

const used = Object.entries({
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  CircleCheck,
  CircleX,
  Copy,
  Ellipsis,
  File,
  FileText,
  Folder,
  FolderOpen,
  LoaderCircle,
  Minus,
  Search,
  TriangleAlert,
  Upload,
  User
}).map(([name, icon]) => ({ name, icon }))
</script>
