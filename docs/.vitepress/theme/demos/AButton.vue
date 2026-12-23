<script setup>
import { ref } from 'vue'
import { Plus, Trash2, X } from '@lucide/vue'
import AButton from '../../../../components/AButton.vue'

const count = ref(0)
const saving = ref(false)

function save() {
  saving.value = true
  setTimeout(() => {
    saving.value = false
  }, 1500)
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-4">
      <AButton :loading="saving" @click="save">{{ saving ? '저장 중' : '저장 (누르면 로딩)' }}</AButton>
      <span class="text-sm text-text-tertiary">누르면 1.5초 동안 로딩 상태가 됩니다</span>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <AButton icon-only aria-label="추가" @click="count++"><Plus aria-hidden="true" :size="20" :stroke-width="2" /></AButton>
      <AButton icon-only variant="secondary" size="lg" aria-label="추가" @click="count++">
        <Plus aria-hidden="true" :size="16" :stroke-width="2" />
      </AButton>
      <AButton icon-only variant="danger" size="md" aria-label="삭제" @click="count++">
        <Trash2 aria-hidden="true" :size="16" :stroke-width="2" />
      </AButton>
      <AButton icon-only variant="ghost" size="sm" aria-label="닫기" @click="count++"
        ><X aria-hidden="true" :size="16" :stroke-width="2"
      /></AButton>
      <AButton icon-only variant="secondary" size="md" aria-label="저장 중" loading
        ><Plus aria-hidden="true" :size="16" :stroke-width="2"
      /></AButton>
    </div>
    <span class="text-sm text-text-tertiary">아이콘만 있는 버튼(icon-only). 클릭 횟수: {{ count }}</span>
  </div>
</template>
