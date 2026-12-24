<!-- 생성 파일: npm run build:ai. 원본은 ai-src/patterns, docs/.vitepress/theme/demos/patterns -->

# 카탈로그 화면

데이터셋, 모델, API 같은 자원을 검색하고 걸러서 카드나 목록으로 보는 화면의 기준 예시다. 새 화면은 이 구성과 코드에서 시작하고, 데이터와 문구만 바꾼다.

## 쓰는 경우

- 데이터 카탈로그, 모델 저장소, API 목록처럼 자원마다 종류, 규모, 담당자를 함께 보여 줘야 하는 화면
- 사용자가 무엇을 찾을지 먼저 검색하는 화면. 행을 골라 한꺼번에 처리하는 일이 주된 화면이면 목록 화면(`ADataTable`)을 쓴다

## 화면 구성

1. 바깥: `flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface`
2. 페이지 헤더: 제목 `h1 text-3xl font-bold`, 설명 한 줄, 오른쪽에 보조 버튼(`secondary`)과 주요 버튼(`primary`) 하나씩
3. 요약 수치: `dl grid grid-cols-4 gap-4`. 칸마다 `rounded-xl border border-border-subtle p-5` 안에 이름(`text-sm font-medium text-text-secondary`)과 오른쪽 아이콘 칸(`size-8 rounded-lg bg-tone-primary-bg text-tone-primary-text`), 큰 값(`text-3xl font-bold tabular-nums`), 지난달 대비 증감(화살표 + 값, 좋은 변화는 `text-status-success-text`, 나쁜 변화는 `text-status-danger-text`), 오른쪽 아래 비율 눈금 20칸(칠한 칸 `bg-border-strong`, 빈 칸 `bg-border-subtle`. 숫자보다 튀지 않게 회색으로 둔다, `role="img"` 와 `aria-label`)
4. 검색: `AInput search clearable size="lg"` 를 `max-w-2xl` 칸에 두고, 아래에 자주 찾는 태그 `AFilterChip` 묶음
5. 범위 탭: `ALineTabs`(전체, 내 자원, 즐겨찾기). 탭 이름 뒤에 건수를 붙인다
6. 본문: `flex gap-10 items-start`. 왼쪽 `aside sticky top-8 w-56` 필터, 오른쪽 결과 영역
7. 왼쪽 필터: 종류와 상태는 `ACheckbox` 와 오른쪽 끝 건수, 갱신 시점과 공개 범위는 `ARadioGroup`. 묶음 사이는 `h-px bg-border-subtle` 선
8. 결과 줄: 왼쪽에 "자원 N건"과 적용된 조건 칩(`AFilterChip active`) 그리고 초기화 버튼, 오른쪽에 정렬 `ASelect size="md"` 와 보기 전환 `ASegmentedControl`
9. 결과: `AResourceList`. `actions` 슬롯에 즐겨찾기 버튼과 `ADropdownMenu`
10. 쪽 넘기기: 결과 바로 아래 `APagination`

## 규칙

- 결과 줄의 정렬과 보기 전환은 높이 32px 로 맞춘다(`ASelect size="md"`, `ASegmentedControl` 기본 `sm`).
- 범위 탭 건수는 다른 필터와 상관없이 센다. 필터 체크박스 옆 건수는 자기 조건만 뺀 결과로 센다.
- 검색은 이름뿐 아니라 설명과 태그에서도 찾는다. 태그 칩은 다시 누르면 꺼진다.
- 적용된 조건은 결과 줄에 칩으로 모두 보이고, 칩을 누르면 그 조건만 꺼진다.
- 즐겨찾기 버튼은 `AButton variant="ghost" size="sm" icon-only` 에 `aria-label`(자원 이름 포함)과 `aria-pressed` 를 준다. 켜진 별은 `fill="currentColor"` 와 `text-status-warning-solid`(면 채움용 호박색)다. 글자용 `text-tone-yellow-text` 는 어두워 칙칙하다.
- 조건, 범위, 정렬, 쪽 크기가 바뀌면 `page` 를 1로 되돌린다.
- 결과가 없으면 `AEmptyState` 에 "조건 모두 해제" 버튼을 둔다.
- 보기 방식 기본값은 목록이다. 고른 값은 다음 방문에도 남긴다.

## 흔한 실수

- 요약 수치에 증감 색을 오름은 초록, 내림은 빨강으로 고정한다. 문제 건수가 늘면 나쁜 변화이므로 빨강이다.
- 검색창을 정렬 선택과 같은 크기로 도구 줄 구석에 둔다. 이 화면에서는 검색이 첫 동작이다.
- 정렬 `ASelect` 에 `size` 를 빠뜨려 기본 `xl` 높이로 어긋난다.
- 적용된 조건을 왼쪽 필터에만 보여 줘서 지금 무엇으로 걸렀는지 한눈에 알 수 없다.

## 코드

예시 데이터는 서버에서 받은 값으로 바꾼다. 문서 사이트의 같은 이름 페이지(`/patterns/catalog`)에서 실제로 그려진 모습을 볼 수 있다.

```vue
<script setup>
// 카탈로그 화면: 페이지 헤더, 요약 수치, 범위 탭, 큰 검색과 자주 찾는 태그, 왼쪽 필터, 결과 줄, 자원 목록, 쪽 넘기기
// 표 대신 AResourceList 로 자원마다 종류, 규모, 컬럼, 담당자를 보여 준다. 영역은 카드로 감싸지 않고 선과 여백으로 나눈다
import { computed, ref, watch } from 'vue'
import { Activity, ArrowDown, ArrowUp, Download, Ellipsis, HardDrive, Layers, RefreshCw, SearchX, Star, Upload } from '@lucide/vue'
import {
  AButton,
  ACheckbox,
  ADropdownMenu,
  AEmptyState,
  AFilterChip,
  AInput,
  ALineTabs,
  APagination,
  ARadioGroup,
  AResourceList,
  ASegmentedControl,
  ASelect
} from '@mobigen/rnd-design-system'

// 예시 데이터. 실제 화면에서는 서버에서 받는다. 쪽 넘기기가 보이도록 기본 8건을 돌려 23건을 만든다
const ME = '김하늘'
const OWNERS = ['김하늘', '이도윤', '박서진', '최유나', '정민호', '한지우']
const BASE = [
  {
    type: 'dataset',
    title: '공공문서 OCR 학습 데이터셋',
    description: '행정 문서 스캔본과 글자 위치 라벨',
    format: 'Parquet',
    status: ['공개', 'success'],
    tags: ['OCR', '문서'],
    stats: [
      ['행', '128,400'],
      ['컬럼', '12'],
      ['용량', '48 GB']
    ],
    fields: [
      ['doc_id', 'text'],
      ['page_no', 'number'],
      ['bbox', 'json'],
      ['created_at', 'date']
    ],
    fieldCount: 12
  },
  {
    type: 'table',
    title: '민원 접수 이력',
    description: '전국 지자체 민원 접수와 처리 결과',
    format: 'PostgreSQL',
    private: true,
    status: ['동기화', 'info'],
    tags: ['민원'],
    stats: [
      ['행', '2.1M'],
      ['컬럼', '18'],
      ['갱신', '매일']
    ],
    fields: [
      ['receipt_id', 'number'],
      ['category', 'text'],
      ['region', 'geo'],
      ['received_at', 'date']
    ],
    fieldCount: 18
  },
  {
    type: 'model',
    title: '문서 요약 모델 v2',
    description: '한국어 행정 문서를 세 문장으로 요약',
    format: 'PyTorch',
    status: ['학습 중', 'warning'],
    tags: ['문서', 'LLM'],
    stats: [
      ['파라미터', '1.3B'],
      ['ROUGE-L', '0.47'],
      ['용량', '2.4 GB']
    ]
  },
  {
    type: 'api',
    title: '민원 분류 API',
    description: '민원 글을 24개 유형으로 나눠 돌려줌',
    format: 'REST',
    status: ['운영', 'success'],
    tags: ['민원', 'LLM'],
    stats: [
      ['엔드포인트', '6'],
      ['일 호출', '3,120'],
      ['응답', '120ms']
    ]
  },
  {
    type: 'file',
    title: '기상 관측 원본',
    description: '관측소 10분 단위 기온과 강수량 원본',
    format: 'CSV',
    private: true,
    status: ['보관', 'neutral'],
    tags: ['시계열'],
    stats: [
      ['파일', '2,184'],
      ['컬럼', '9'],
      ['용량', '310 GB']
    ],
    fields: [
      ['station_id', 'number'],
      ['observed_at', 'date'],
      ['temp', 'number'],
      ['location', 'geo']
    ],
    fieldCount: 9
  },
  {
    type: 'dataset',
    title: '교통 CCTV 객체 라벨',
    description: '도심 교차로 영상의 차량, 보행자 박스 라벨',
    format: 'COCO JSON',
    status: ['공개', 'success'],
    tags: ['영상'],
    stats: [
      ['이미지', '86,000'],
      ['클래스', '14'],
      ['용량', '120 GB']
    ],
    fields: [
      ['image_id', 'number'],
      ['label', 'text'],
      ['bbox', 'json'],
      ['captured_at', 'date']
    ],
    fieldCount: 8
  },
  {
    type: 'table',
    title: '전력 사용량 시계열',
    description: '산업 단지 계량기 15분 단위 사용량',
    format: 'ClickHouse',
    status: ['동기화', 'info'],
    tags: ['시계열'],
    stats: [
      ['행', '540M'],
      ['컬럼', '7'],
      ['갱신', '15분']
    ],
    fields: [
      ['meter_id', 'text'],
      ['ts', 'date'],
      ['kwh', 'number'],
      ['site', 'geo']
    ],
    fieldCount: 7
  },
  {
    type: 'model',
    title: '설비 이상 탐지 모델',
    description: '진동 센서 신호로 고장 징후를 찾음',
    format: 'ONNX',
    status: ['배포', 'success'],
    tags: ['시계열'],
    stats: [
      ['파라미터', '24M'],
      ['F1', '0.91'],
      ['용량', '96 MB']
    ]
  }
]
// 갱신 시점. days 는 필터 계산용이고 화면에는 label 을 쓴다
const UPDATED = [
  { label: '방금', days: 0 },
  { label: '1시간 전', days: 0 },
  { label: '어제', days: 1 },
  { label: '2일 전', days: 2 },
  { label: '5일 전', days: 5 },
  { label: '1주 전', days: 7 },
  { label: '3주 전', days: 21 },
  { label: '2달 전', days: 60 }
]
const resources = Array.from({ length: 23 }, (_, i) => {
  const b = BASE[i % BASE.length]
  const n = Math.floor(i / BASE.length)
  const u = UPDATED[(i * 3) % UPDATED.length]
  return {
    id: i + 1,
    type: b.type,
    title: n ? `${b.title} (${n + 1}차)` : b.title,
    description: b.description,
    format: b.format,
    private: !!b.private,
    status: { label: b.status[0], tone: b.status[1] },
    tags: b.tags,
    stats: b.stats.map(([label, value]) => ({ label, value })),
    fields: b.fields?.map(([name, type]) => ({ name, type })),
    fieldCount: b.fieldCount,
    owner: { name: OWNERS[i % OWNERS.length] },
    updated: u.label,
    days: u.days
  }
})

const TYPE_OPTIONS = [
  { value: 'dataset', label: '데이터셋' },
  { value: 'table', label: '테이블' },
  { value: 'model', label: '모델' },
  { value: 'api', label: 'API' },
  { value: 'file', label: '파일' }
]
const STATUS_OPTIONS = ['공개', '동기화', '학습 중', '운영', '배포', '보관']
const TAGS = ['OCR', '민원', '시계열', '영상', 'LLM', '문서']

// 요약 수치. delta 는 지난달 대비 변화, ratio 는 눈금에 칠할 비율(0~1)이다
const SUMMARY = [
  {
    label: '전체 자원',
    icon: Layers,
    value: resources.length,
    delta: 12,
    unit: '%',
    good: true,
    ratio: resources.filter((r) => !r.private).length / resources.length,
    meterLabel: '공개 자원 비율'
  },
  {
    label: '이번 주 갱신',
    icon: RefreshCw,
    value: resources.filter((r) => r.days < 7).length,
    delta: 27,
    unit: '%',
    good: true,
    ratio: resources.filter((r) => r.days < 7).length / resources.length,
    meterLabel: '전체 중 갱신 비율'
  },
  {
    label: '운영 중인 API',
    icon: Activity,
    value: resources.filter((r) => r.type === 'api').length,
    delta: 8,
    unit: '%',
    good: true,
    ratio: 0.99,
    meterLabel: '응답 성공률'
  },
  {
    label: '저장 용량',
    icon: HardDrive,
    value: '1.8 TB',
    delta: 5,
    unit: '%',
    good: false,
    ratio: 1.8 / 5,
    meterLabel: '할당 5 TB 중 사용'
  }
]

const scope = ref('all')
const keyword = ref('')
const tag = ref('')
const types = ref([])
const statuses = ref([])
const access = ref('all')
const recent = ref('all')
const sort = ref('updated')
const view = ref('list')
const page = ref(1)
const perPage = ref(10)
const favorites = ref([1, 6, 11])

// 범위 탭은 다른 조건과 따로 센다. 탭 옆 숫자가 필터에 따라 흔들리지 않게 하기 위해서다
const inScope = (r, s = scope.value) =>
  s === 'all' || (s === 'mine' && r.owner.name === ME) || (s === 'favorite' && favorites.value.includes(r.id))
const scopeTabs = computed(() => [
  { value: 'all', label: `전체 ${resources.length}` },
  { value: 'mine', label: `내 자원 ${resources.filter((r) => inScope(r, 'mine')).length}` },
  { value: 'favorite', label: `즐겨찾기 ${favorites.value.length}` }
])

const matches = (r, skip) => {
  const q = keyword.value.trim()
  return (
    inScope(r) &&
    (!q || r.title.includes(q) || r.description.includes(q) || r.tags.some((t) => t.includes(q))) &&
    (!tag.value || r.tags.includes(tag.value)) &&
    (skip === 'type' || !types.value.length || types.value.includes(r.type)) &&
    (skip === 'status' || !statuses.value.length || statuses.value.includes(r.status.label)) &&
    (access.value === 'all' || (access.value === 'private') === r.private) &&
    (recent.value === 'all' || r.days <= Number(recent.value))
  )
}
const filtered = computed(() => {
  const list = resources.filter((r) => matches(r))
  if (sort.value === 'name') return [...list].sort((a, b) => a.title.localeCompare(b.title, 'ko'))
  return list
})
const items = computed(() => filtered.value.slice((page.value - 1) * perPage.value, page.value * perPage.value))
// 체크박스 옆 숫자는 자기 조건을 뺀 결과로 센다. 켰을 때 몇 건이 되는지 보이기 위해서다
const typeCount = (t) => resources.filter((r) => matches(r, 'type') && r.type === t).length
const statusCount = (s) => resources.filter((r) => matches(r, 'status') && r.status.label === s).length

function toggle(list, v) {
  list.value = list.value.includes(v) ? list.value.filter((x) => x !== v) : [...list.value, v]
}
const RECENT_LABEL = { 7: '7일 안 갱신', 30: '30일 안 갱신' }
const activeChips = computed(() => [
  ...(tag.value ? [{ key: 'tag', label: `#${tag.value}`, clear: () => (tag.value = '') }] : []),
  ...types.value.map((t) => ({ key: t, label: TYPE_OPTIONS.find((o) => o.value === t).label, clear: () => toggle(types, t) })),
  ...statuses.value.map((s) => ({ key: s, label: s, clear: () => toggle(statuses, s) })),
  ...(access.value !== 'all'
    ? [{ key: 'access', label: access.value === 'public' ? '공개' : '비공개', clear: () => (access.value = 'all') }]
    : []),
  ...(recent.value !== 'all' ? [{ key: 'recent', label: RECENT_LABEL[recent.value], clear: () => (recent.value = 'all') }] : [])
])
function clearAll() {
  keyword.value = ''
  tag.value = ''
  types.value = []
  statuses.value = []
  access.value = 'all'
  recent.value = 'all'
}
// 조건이 바뀌면 첫 쪽으로 돌아간다. 없는 쪽에 머물러 빈 화면이 보이지 않게 하기 위해서다
watch([scope, keyword, tag, types, statuses, access, recent, perPage, sort], () => (page.value = 1))

const isFavorite = (item) => favorites.value.includes(item.id)
const MENU = [[{ label: '상세 보기' }, { label: '복제' }, { label: '권한 설정' }], [{ label: '삭제' }]]
</script>

<template>
  <div class="flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface font-sans">
    <header class="flex items-end justify-between gap-6">
      <div class="flex flex-col gap-2">
        <h1 class="m-0 text-3xl font-bold text-text-primary">데이터 카탈로그</h1>
        <p class="m-0 text-base text-text-secondary">연구센터가 관리하는 데이터셋, 테이블, 모델, API를 찾고 가져다 씁니다.</p>
      </div>
      <div class="flex items-center gap-2">
        <AButton variant="secondary" size="md"><Download :size="16" aria-hidden="true" />목록 내보내기</AButton>
        <AButton variant="primary" size="md"><Upload :size="16" aria-hidden="true" />자원 등록</AButton>
      </div>
    </header>

    <!-- 요약 수치: 칸마다 이름과 아이콘, 큰 값, 지난달 대비 증감, 비율 눈금(20칸)을 둔다.
         증감 색은 오름, 내림이 아니라 좋은 변화인지(good)로 정한다. 문제 건수가 늘면 빨강이다 -->
    <dl class="grid grid-cols-4 gap-4 m-0">
      <div v-for="s in SUMMARY" :key="s.label" class="flex flex-col gap-4 p-5 rounded-xl border border-border-subtle bg-bg-surface">
        <div class="flex items-center justify-between gap-2">
          <dt class="text-sm font-medium text-text-secondary">{{ s.label }}</dt>
          <span
            class="inline-flex items-center justify-center size-8 rounded-lg bg-tone-primary-bg text-tone-primary-text"
            aria-hidden="true"
          >
            <component :is="s.icon" :size="16" :stroke-width="2" />
          </span>
        </div>
        <div class="flex items-end justify-between gap-4">
          <div class="flex flex-col gap-1 min-w-0">
            <dd class="m-0 text-3xl font-bold text-text-primary tabular-nums leading-none">{{ s.value }}</dd>
            <dd class="flex items-center gap-1.5 m-0 text-xs whitespace-nowrap">
              <span
                class="inline-flex items-center gap-0.5 font-semibold tabular-nums"
                :class="s.good ? 'text-status-success-text' : 'text-status-danger-text'"
              >
                <component :is="s.delta > 0 ? ArrowUp : ArrowDown" :size="12" :stroke-width="2.5" aria-hidden="true" />
                <span class="sr-only">{{ s.delta > 0 ? '증가' : '감소' }}</span>{{ Math.abs(s.delta) }}{{ s.unit }}
              </span>
              <span class="text-text-tertiary">지난달 대비</span>
            </dd>
          </div>
          <!-- 비율 눈금은 그림이므로 읽을 값을 aria-label 로 준다 -->
          <dd class="flex items-end gap-0.5 h-7 m-0 shrink-0" role="img" :aria-label="`${s.meterLabel} ${Math.round(s.ratio * 100)}%`">
            <span
              v-for="n in 20"
              :key="n"
              class="w-0.5 h-full rounded-full"
              :class="n <= Math.round(s.ratio * 20) ? 'bg-border-strong' : 'bg-border-subtle'"
            />
          </dd>
        </div>
      </div>
    </dl>

    <!-- 검색: 화면에서 가장 먼저 쓰는 동작이라 크게 두고, 아래에 자주 찾는 태그를 바로 누를 수 있게 둔다 -->
    <section class="flex flex-col gap-3" aria-label="자원 검색">
      <div class="max-w-2xl">
        <AInput
          v-model="keyword"
          aria-label="자원 검색"
          placeholder="자원 이름, 설명, 태그로 검색"
          search
          clearable
          clear-label="검색어 지우기"
          size="lg"
        />
      </div>
      <div class="flex flex-wrap items-center gap-2" role="group" aria-label="자주 찾는 태그">
        <span class="mr-1 text-xs text-text-tertiary">자주 찾는 태그</span>
        <AFilterChip v-for="t in TAGS" :key="t" :label="`#${t}`" :active="tag === t" @click="tag = tag === t ? '' : t" />
      </div>
    </section>

    <div class="flex flex-col gap-6">
      <ALineTabs v-model="scope" :tabs="scopeTabs" aria-label="보기 범위" />

      <div class="flex gap-10 items-start">
        <!-- 왼쪽 필터. 스크롤해도 따라오게 sticky 로 둔다 -->
        <aside class="sticky top-8 w-56 shrink-0 flex flex-col gap-6" aria-label="필터">
          <fieldset class="flex flex-col gap-2.5 m-0 p-0 border-none">
            <legend class="mb-2.5 text-xs font-semibold text-text-tertiary">종류</legend>
            <div v-for="t in TYPE_OPTIONS" :key="t.value" class="flex items-center justify-between">
              <ACheckbox :model-value="types.includes(t.value)" @update:model-value="toggle(types, t.value)">{{ t.label }}</ACheckbox>
              <span class="text-xs text-text-tertiary tabular-nums">{{ typeCount(t.value) }}</span>
            </div>
          </fieldset>

          <div class="h-px bg-border-subtle" />

          <fieldset class="flex flex-col gap-2.5 m-0 p-0 border-none">
            <legend class="mb-2.5 text-xs font-semibold text-text-tertiary">상태</legend>
            <div v-for="s in STATUS_OPTIONS" :key="s" class="flex items-center justify-between">
              <ACheckbox :model-value="statuses.includes(s)" @update:model-value="toggle(statuses, s)">{{ s }}</ACheckbox>
              <span class="text-xs text-text-tertiary tabular-nums">{{ statusCount(s) }}</span>
            </div>
          </fieldset>

          <div class="h-px bg-border-subtle" />

          <div class="flex flex-col gap-2.5">
            <span class="text-xs font-semibold text-text-tertiary">갱신 시점</span>
            <ARadioGroup
              v-model="recent"
              aria-label="갱신 시점"
              :options="[
                { value: 'all', label: '전체' },
                { value: '7', label: '7일 안' },
                { value: '30', label: '30일 안' }
              ]"
            />
          </div>

          <div class="h-px bg-border-subtle" />

          <div class="flex flex-col gap-2.5">
            <span class="text-xs font-semibold text-text-tertiary">공개 범위</span>
            <ARadioGroup
              v-model="access"
              aria-label="공개 범위"
              :options="[
                { value: 'all', label: '전체' },
                { value: 'public', label: '공개' },
                { value: 'private', label: '비공개' }
              ]"
            />
          </div>
        </aside>

        <section class="flex-1 min-w-0 flex flex-col gap-4" aria-label="검색 결과">
          <!-- 결과 줄: 왼쪽에 건수와 적용된 조건, 오른쪽에 정렬과 보기 방식. 세 컨트롤 높이는 32px 로 맞춘다 -->
          <div class="flex items-center gap-3 min-h-8">
            <p class="m-0 shrink-0 text-sm text-text-secondary">
              자원 <strong class="font-semibold text-text-primary tabular-nums">{{ filtered.length }}</strong>건
            </p>
            <div v-if="activeChips.length" class="flex flex-wrap items-center gap-2" role="group" aria-label="적용된 조건">
              <AFilterChip v-for="c in activeChips" :key="c.key" :label="c.label" active @click="c.clear()" />
              <AButton variant="ghost" size="sm" @click="clearAll">초기화</AButton>
            </div>
            <div class="flex items-center gap-2 ml-auto shrink-0">
              <div class="w-36">
                <ASelect
                  v-model="sort"
                  aria-label="정렬"
                  size="md"
                  :options="[
                    { value: 'updated', label: '최근 수정순' },
                    { value: 'name', label: '이름순' }
                  ]"
                />
              </div>
              <ASegmentedControl
                v-model="view"
                aria-label="보기 방식"
                :options="[
                  { value: 'list', label: '목록' },
                  { value: 'grid', label: '카드' }
                ]"
              />
            </div>
          </div>

          <AEmptyState
            v-if="!filtered.length"
            :icon="SearchX"
            title="조건에 맞는 자원이 없습니다"
            description="필터를 줄이거나 다른 이름으로 찾아보세요."
          >
            <AButton variant="secondary" @click="clearAll">조건 모두 해제</AButton>
          </AEmptyState>
          <AResourceList v-else :items="items" :view="view" aria-label="데이터 자원">
            <!-- 즐겨찾기는 누르면 바로 바뀌는 토글이라 aria-pressed 로 상태를 알린다 -->
            <template #actions="{ item }">
              <AButton
                variant="ghost"
                size="sm"
                icon-only
                :aria-label="`${item.title} 즐겨찾기`"
                :aria-pressed="isFavorite(item)"
                @click="toggle(favorites, item.id)"
              >
                <Star
                  :size="16"
                  aria-hidden="true"
                  :class="isFavorite(item) ? 'text-status-warning-solid' : ''"
                  :fill="isFavorite(item) ? 'currentColor' : 'none'"
                />
              </AButton>
              <ADropdownMenu :sections="MENU" icon-only variant="ghost" size="sm" align="end" :aria-label="`${item.title} 메뉴`">
                <template #trigger><Ellipsis :size="16" aria-hidden="true" /></template>
              </ADropdownMenu>
            </template>
          </AResourceList>

          <APagination
            v-if="filtered.length"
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
      </div>
    </div>
  </div>
</template>
```
