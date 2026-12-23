<script setup>
// 목록 화면: 페이지 헤더, 검색과 필터, 여러 행 선택 표, 쪽 넘기기, 선택 막대, 삭제 확인
// 표를 카드로 감싸지 않는다. 흰 바탕 위에 제목, 도구 줄, 표를 여백으로만 나눈다
import { computed, ref, watch } from 'vue'
import { SearchX } from '@lucide/vue'
import {
  AAlertDialog,
  ABadge,
  ABreadcrumb,
  AButton,
  AAvatar,
  ADataTable,
  AEmptyState,
  AFilterChip,
  AInput,
  APagination,
  ASelectionBar
} from '@mobigen/rnd-design-system'

// 예시 데이터. 실제 화면에서는 서버에서 받는다
const projects = ref([
  {
    id: 1,
    code: 'RS-2025-01021',
    name: '멀티모달 공공문서 이해 모델 개발',
    agency: 'IITP',
    owner: '김하늘',
    year: '2 / 4차년도',
    status: '진행 중',
    end: '2028-12-31'
  },
  {
    id: 2,
    code: 'RS-2024-00417',
    name: '제조 설비 이상 탐지 플랫폼',
    agency: 'KEIT',
    owner: '박서준',
    year: '3 / 3차년도',
    status: '집행 지연',
    end: '2027-03-31'
  },
  {
    id: 3,
    code: 'RS-2026-00233',
    name: '공공 데이터 품질 자동 진단',
    agency: 'NIA',
    owner: '이도윤',
    year: '1 / 2차년도',
    status: '진행 중',
    end: '2028-03-31'
  },
  {
    id: 4,
    code: 'RS-2025-02210',
    name: '의료 영상 판독 보조 AI 실증',
    agency: 'KHIDI',
    owner: '최유진',
    year: '2 / 3차년도',
    status: '점검 필요',
    end: '2028-06-30'
  },
  {
    id: 5,
    code: 'RS-2026-01187',
    name: '음성 기반 민원 상담 에이전트',
    agency: 'NIPA',
    owner: '정민재',
    year: '1 / 3차년도',
    status: '진행 중',
    end: '2029-06-30'
  },
  {
    id: 6,
    code: 'RS-2023-00912',
    name: '스마트 물류 수요 예측 모델',
    agency: 'KEIT',
    owner: '김하늘',
    year: '3 / 3차년도',
    status: '종료',
    end: '2026-06-30'
  },
  {
    id: 7,
    code: 'RS-2025-00388',
    name: '재난 영상 실시간 분석 시스템',
    agency: 'IITP',
    owner: '한지우',
    year: '2 / 3차년도',
    status: '진행 중',
    end: '2027-12-31'
  },
  {
    id: 8,
    code: 'RS-2024-01654',
    name: '농작물 생육 예측 데이터 플랫폼',
    agency: 'IPET',
    owner: '오세훈',
    year: '3 / 4차년도',
    status: '진행 중',
    end: '2027-12-31'
  },
  {
    id: 9,
    code: 'RS-2023-02045',
    name: '법률 문서 검색 언어 모델',
    agency: 'IITP',
    owner: '이도윤',
    year: '3 / 3차년도',
    status: '종료',
    end: '2026-03-31'
  },
  {
    id: 10,
    code: 'RS-2026-00502',
    name: '전력 설비 열화 진단 AI',
    agency: 'KETEP',
    owner: '박서준',
    year: '1 / 3차년도',
    status: '진행 중',
    end: '2029-03-31'
  },
  {
    id: 11,
    code: 'RS-2025-01733',
    name: '교통 신호 최적화 강화학습',
    agency: 'KAIA',
    owner: '정민재',
    year: '2 / 3차년도',
    status: '집행 지연',
    end: '2028-02-29'
  },
  {
    id: 12,
    code: 'RS-2024-00876',
    name: '해양 쓰레기 위성 탐지',
    agency: 'KIMST',
    owner: '최유진',
    year: '3 / 3차년도',
    status: '진행 중',
    end: '2027-05-31'
  }
])

const STATUSES = ['진행 중', '집행 지연', '점검 필요', '종료']
// 모든 상태를 배지로 보이되 색의 세기로 순서를 둔다
// 문제(warning, danger)가 가장 진하고, 정상 진행은 옅은 주 색, 끝난 과제는 회색이라 문제 있는 행이 먼저 보인다
const STATUS_TONE = { '진행 중': 'primary', '집행 지연': 'warning', '점검 필요': 'danger', 종료: 'neutral' }

const keyword = ref('')
const statusFilter = ref([])
const page = ref(1)
const perPage = ref(10)
const selected = ref([])

const columns = [
  { key: 'name', label: '과제명', width: '2.4fr' },
  { key: 'agency', label: '전문기관', width: '100px' },
  { key: 'owner', label: '연구책임자', width: '130px' },
  { key: 'year', label: '연차', width: '110px' },
  { key: 'status', label: '상태', width: '110px' },
  { key: 'end', label: '종료일', width: '120px', align: 'right' }
]

const filtered = computed(() =>
  projects.value.filter(
    (p) => p.name.includes(keyword.value.trim()) && (!statusFilter.value.length || statusFilter.value.includes(p.status))
  )
)
const rows = computed(() => filtered.value.slice((page.value - 1) * perPage.value, page.value * perPage.value))
// 필터 칩 개수는 검색어만 적용한 결과로 센다. 다른 칩을 켰을 때 몇 건이 남는지 보여 주기 위해서다
const countOf = (status) => projects.value.filter((p) => p.name.includes(keyword.value.trim()) && p.status === status).length

function toggleStatus(status) {
  statusFilter.value = statusFilter.value.includes(status)
    ? statusFilter.value.filter((s) => s !== status)
    : [...statusFilter.value, status]
}
function clearFilters() {
  keyword.value = ''
  statusFilter.value = []
}

// 조건이나 쪽 크기가 바뀌면 첫 쪽으로 돌아가고 선택을 비운다. 보이지 않는 행이 선택된 채 남지 않게 하기 위해서다
watch([keyword, statusFilter, perPage], () => {
  page.value = 1
  selected.value = []
})

const confirmOpen = ref(false)
function removeSelected() {
  projects.value = projects.value.filter((p) => !selected.value.includes(p.id))
  selected.value = []
}
</script>

<template>
  <div class="flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface">
    <header class="flex items-end justify-between gap-6">
      <div class="flex flex-col gap-2">
        <ABreadcrumb :items="[{ label: '홈', href: '#' }, { label: '과제 관리', href: '#' }, { label: '과제 목록' }]" />
        <h1 class="m-0 text-3xl font-bold text-text-primary">과제 목록</h1>
        <p class="m-0 text-base text-text-secondary">연구센터가 수행했거나 수행 중인 국책 과제 {{ projects.length }}건</p>
      </div>
      <AButton variant="primary" size="md">과제 등록</AButton>
    </header>

    <section class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <AInput
          v-model="keyword"
          aria-label="과제명 검색"
          placeholder="과제명 검색"
          search
          clearable
          clear-label="검색어 지우기"
          size="md"
        />
        <div role="group" aria-label="상태" class="flex flex-wrap gap-2">
          <AFilterChip
            v-for="s in STATUSES"
            :key="s"
            :label="s"
            :count="countOf(s)"
            :active="statusFilter.includes(s)"
            @click="toggleStatus(s)"
          />
        </div>
        <span class="ml-auto text-sm text-text-secondary">전체 {{ filtered.length }}건</span>
      </div>

      <ADataTable
        v-model="selected"
        :columns="columns"
        :rows="rows"
        multiple
        aria-label="과제 목록"
        select-all-label="이 쪽의 과제 모두 선택"
        :row-select-label="(row) => row.name + ' 선택'"
      >
        <template #cell-name="{ row }">
          <span class="flex flex-col min-w-0">
            <span class="font-medium text-text-primary truncate">{{ row.name }}</span>
            <span class="text-sm text-text-secondary tabular-nums">{{ row.code }}</span>
          </span>
        </template>
        <!-- 사람 열은 이니셜 아바타를 이름 앞에 둔다. 이름이 옆에 있으므로 아바타는 읽지 않게 숨긴다 -->
        <template #cell-owner="{ value }">
          <span class="flex items-center gap-2 min-w-0">
            <AAvatar :initials="value.slice(0, 1)" size="sm" aria-hidden="true" />
            <span class="truncate">{{ value }}</span>
          </span>
        </template>
        <template #cell-status="{ value }">
          <ABadge :tone="STATUS_TONE[value] ?? 'neutral'">{{ value }}</ABadge>
        </template>
        <template #cell-end="{ value }">
          <span class="tabular-nums">{{ value }}</span>
        </template>
        <template #empty>
          <AEmptyState :icon="SearchX" title="조건에 맞는 과제가 없습니다">
            <template #description>
              다른 검색어로 찾거나
              <button
                type="button"
                class="p-0 border-none bg-transparent font-sans text-sm font-medium text-text-primary underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                @click="clearFilters"
              >
                조건을 모두 해제
              </button>
              해 보세요.
            </template>
          </AEmptyState>
        </template>
      </ADataTable>

      <APagination
        v-model:page="page"
        v-model:per-page="perPage"
        :total="filtered.length"
        :per-page-options="[10, 20, 50]"
        prev-label="이전 쪽"
        next-label="다음 쪽"
        per-page-label="쪽당 개수"
        :per-page-text="(n) => `${n}개씩`"
        :page-text="(p, total) => `${p} / ${total} 쪽`"
      />
    </section>

    <ASelectionBar :count="selected.length" clear-label="선택 해제" @clear="selected = []">
      <AButton variant="secondary">내보내기</AButton>
      <AButton variant="danger" @click="confirmOpen = true">삭제</AButton>
    </ASelectionBar>

    <AAlertDialog
      v-model="confirmOpen"
      :title="`과제 ${selected.length}건을 삭제할까요?`"
      description="삭제한 과제와 연결된 기록은 되돌릴 수 없습니다."
      cancel-text="취소"
      confirm-text="삭제"
      confirm-variant="danger"
      @confirm="removeSelected"
    />
  </div>
</template>
