<script setup>
import { ref } from 'vue'
import { FilePlus, Download, FileText, Settings } from '@lucide/vue'
import ACommand from '../../../../components/ACommand.vue'

const selected = ref('')
const items = [
  { label: '새 문서 만들기', hint: '동작' },
  { label: '검색 결과 내보내기', hint: '동작' },
  { label: '분기_보고서_초안.docx', hint: '파일' },
  { label: '회의록_정리.pdf', hint: '파일' },
  { label: '설정', hint: '이동', disabled: true }
]
const iconItems = [
  { label: '설정', hint: '이동', icon: Settings, disabled: true },
  { label: '새 문서 만들기', hint: '동작', icon: FilePlus },
  { label: '검색 결과 내보내기', hint: '동작', icon: Download },
  { label: '분기_보고서_초안.docx', hint: '파일', icon: FileText },
  { label: '회의록_정리.pdf', hint: '파일', icon: FileText }
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-start gap-4">
      <ACommand
        group-label="아이콘 · 최대 높이 120px"
        placeholder="명령 또는 파일 검색"
        aria-label="명령 팔레트"
        max-height="120px"
        :items="iconItems"
        @select="selected = $event.label"
      />
      <ACommand group-label="item 슬롯" placeholder="명령 또는 파일 검색" :items="items" @select="selected = $event.label">
        <template #item="{ item, active }">
          <span class="truncate" :class="active ? 'font-semibold' : ''">{{ item.label }}</span>
          <span class="text-2xs shrink-0" :class="active ? 'text-action-primary' : 'text-text-tertiary'">{{
            active ? 'Enter' : item.hint
          }}</span>
        </template>
      </ACommand>
    </div>
    <span class="text-sm text-text-tertiary">왼쪽은 아이콘 항목과 max-height, 오른쪽은 item 슬롯. 선택: {{ selected || '없음' }}</span>
  </div>
</template>
