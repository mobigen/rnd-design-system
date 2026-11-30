<script setup>
import { ref } from 'vue'
import { Copy, Scissors, ClipboardPaste } from '@lucide/vue'
import AContextMenu from '../../../../components/AContextMenu.vue'

const selected = ref('')
const items = [{ label: '뒤로' }, { label: '앞으로' }, { label: '새로 고침', disabled: true }, { divider: true }, { label: '북마크 보기' }]
const editItems = [
  { label: '잘라내기', kbd: '⌘X', icon: Scissors },
  { label: '복사', kbd: '⌘C', icon: Copy },
  { label: '붙여넣기', kbd: '⌘V', icon: ClipboardPaste, disabled: true }
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap gap-4">
      <AContextMenu :items="editItems" width="220px" @select="selected = $event.label">
        <div
          class="flex items-center justify-center w-80 max-w-full h-48 rounded-md border border-dashed border-border-strong text-sm text-text-tertiary"
        >
          아이콘·단축키 표시
        </div>
      </AContextMenu>
      <AContextMenu :items="items" @select="selected = $event.label">
        <button
          type="button"
          class="flex items-center justify-center w-80 max-w-full h-48 rounded-md border border-dashed border-border-strong bg-transparent text-sm text-text-tertiary cursor-pointer focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          포커스한 뒤 Shift+F10(키보드로 열기)
        </button>
      </AContextMenu>
    </div>
    <span class="text-sm text-text-tertiary">선택: {{ selected || '없음' }}</span>
  </div>
</template>
