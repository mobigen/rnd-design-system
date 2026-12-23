<script setup>
import { ref, computed } from 'vue'
import ADataTable from '../../../../components/ADataTable.vue'
import AAvatar from '../../../../components/AAvatar.vue'
import ABadge from '../../../../components/ABadge.vue'
import AButton from '../../../../components/AButton.vue'
import ASelectionBar from '../../../../components/ASelectionBar.vue'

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
/* 처음부터 고른 행이 있으면 페이지를 열자마자 하단 막대가 떠서 문서를 가리므로 비워 둔다 */
const checked = ref([])
const fileRows = [
  { id: 1, name: '분기 보고서', type: 'PDF', size: '1.2MB' },
  { id: 2, name: '회의록', type: 'DOCX', size: '340KB' },
  { id: 3, name: '측정값 원본', type: 'CSV', size: '18MB' }
]
const memberColumns = [
  { key: 'name', label: '사용자', width: '1.4fr', sortable: true },
  { key: 'note', label: '메모', width: '2fr', wrap: true },
  { key: 'role', label: '권한', width: '80px', sortable: true }
]
/* 표는 정렬 상태만 알리고, 행 정렬은 여기서 한다 */
const memberSort = ref(null)
const sortedMembers = computed(() => {
  if (!memberSort.value) return memberRows
  const { key, direction } = memberSort.value
  const sign = direction === 'asc' ? 1 : -1
  return [...memberRows].sort((a, b) => String(a[key]).localeCompare(String(b[key]), 'ko') * sign)
})
const memberRows = [
  { id: 1, name: '김지', email: 'kimji@example.com', note: '데이터셋 검수 담당', role: '관리자' },
  {
    id: 2,
    name: '이서',
    email: 'leeseo@example.com',
    note: '긴 메모는 wrap 을 준 열에서 말줄임 없이 여러 줄로 줄바꿈되고, 행 높이가 늘어난다',
    role: '편집자'
  }
]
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
      <ADataTable
        v-model="checked"
        multiple
        aria-label="파일 목록"
        :row-select-label="(row) => `${row.name} 선택`"
        :columns="columns"
        :rows="fileRows"
      />
      <ASelectionBar :count="checked.length" clear-label="선택 해제" @clear="checked = []">
        <AButton variant="secondary">다운로드</AButton>
      </ASelectionBar>
      <span class="text-sm text-text-tertiary"
        >multiple 로 여러 행 고르기. 고른 수가 1 이상이면 화면 아래에 선택 막대가 뜬다. 선택된 id: {{ checked.join(', ') || '없음' }}</span
      >
    </div>
    <div class="flex flex-col gap-2">
      <ADataTable v-model:sort="memberSort" :columns="memberColumns" :rows="sortedMembers" :selectable="false">
        <template #cell-name="{ row }">
          <!-- 이름이 옆에 있으므로 아바타는 읽지 않게 숨긴다 -->
          <div class="flex items-center gap-2.5 min-w-0">
            <AAvatar :initials="row.name.slice(0, 1)" size="md" aria-hidden="true" />
            <div class="flex flex-col min-w-0">
              <span class="truncate">{{ row.name }}</span>
              <span class="truncate text-xs text-text-tertiary">{{ row.email }}</span>
            </div>
          </div>
        </template>
      </ADataTable>
      <span class="text-sm text-text-tertiary"
        >아바타와 두 줄 셀, wrap 열, 열 머리 정렬(사용자, 권한). 행 높이는 최소값이라 내용에 맞춰 늘어난다</span
      >
    </div>
    <div class="flex flex-col gap-2">
      <ADataTable :columns="columns" :rows="[]" empty-text="조건에 맞는 파일이 없습니다" />
      <span class="text-sm text-text-tertiary">행이 없을 때</span>
    </div>
  </div>
</template>
