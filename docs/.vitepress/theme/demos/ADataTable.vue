<script setup>
import { ref } from 'vue'
import ADataTable from '../../../../components/ADataTable.vue'
import ABadge from '../../../../components/ABadge.vue'

const columns = [
  { key: 'name', label: '파일명' },
  { key: 'type', label: '형식' },
  { key: 'size', label: '크기' }
]

const picked = ref(null)
const wideColumns = [
  { key: 'name', label: '파일명', width: '2fr' },
  { key: 'status', label: '상태', width: '100px', align: 'center' },
  { key: 'size', label: '크기', width: '100px', align: 'right' },
  { key: 'action', label: '', width: '90px', align: 'right' }
]
const opened = ref(0)
const wideRows = [
  { id: 1, name: '분기 보고서: 이름이 길면 말줄임으로 잘리고 마우스를 올리면 전체가 보입니다', status: '완료', size: '1.2MB' },
  { id: 2, name: '회의록', status: '실패', size: '340KB' }
]
</script>

<template>
  <div class="flex flex-col gap-8 w-full max-w-xl">
    <div class="flex flex-col gap-2">
      <ADataTable v-model="picked" deselectable :columns="wideColumns" :rows="wideRows">
        <template #cell-status="{ value }">
          <ABadge :tone="value === '완료' ? 'success' : 'danger'">{{ value }}</ABadge>
        </template>
        <template #cell-action>
          <button
            type="button"
            class="h-control-xs px-2 rounded-sm border border-border-default bg-bg-surface text-xs text-text-primary cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
            @click="opened++"
          >
            열기
          </button>
        </template>
      </ADataTable>
      <span class="text-sm text-text-tertiary"
        >셀 슬롯에 배지·버튼 넣기, 열 너비·정렬, 긴 이름 말줄임. 선택된 행 id: {{ picked ?? '없음' }}, 열기 클릭 {{ opened }}회(버튼은 행을
        선택하지 않는다)</span
      >
    </div>
    <div class="flex flex-col gap-2">
      <ADataTable :columns="columns" :rows="[]" empty-text="조건에 맞는 파일이 없습니다" />
      <span class="text-sm text-text-tertiary">행이 없을 때</span>
    </div>
  </div>
</template>
