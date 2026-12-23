<!-- 생성 파일: npm run build:ai. 원본은 ai-src/patterns, docs/.vitepress/theme/demos/patterns -->

# 상세 화면

데이터 한 건의 요약 지표와 정보를 탭으로 나눠 보여 주고 수정, 삭제하는 화면의 기준 예시다. 새 화면은 이 구성과 코드에서 시작하고, 데이터와 문구만 바꾼다.

## 쓰는 경우

- 목록에서 한 건을 골라 들어가는 화면 (과제 상세, 데이터셋 상세, 모델 상세)
- 한 대상의 정보가 많아 개요, 참여 인력, 이력처럼 나눠 보여야 하는 화면

## 화면 구성

1. 바깥: `flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface`
2. 페이지 헤더: `ABreadcrumb`(마지막 항목은 제목과 같은 문구), 제목 `h1 text-3xl font-bold` 과 상태 `ABadge`, 소속 정보 한 줄, 오른쪽에 삭제(`secondary`)와 수정(`primary`)
3. 요약 줄: `grid grid-cols-3 border-y border-border-subtle`, 칸 사이 `border-l`. 값은 `text-2xl font-bold tabular-nums` 와 판단 문장
4. 탭: `ALineTabs` 의 기본 슬롯에서 `value` 로 내용을 나눈다
5. 개요 탭: 소제목 `h2 text-lg font-semibold` 아래 `ADescriptionList layout="vertical" :columns="3"`. 항목마다 라벨 위, 값 아래
6. 이력 탭: `ol` 의 왼쪽 세로선(`border-l`)에 점을 찍는 목록
7. 삭제: `AAlertDialog confirm-variant="danger"` 로 확인하고 결과는 `AToast` 로 알린다

## 규칙

- 사람 열(연구책임자, 이름)은 셀 슬롯에서 `AAvatar size="sm"`(이름 첫 글자, `aria-hidden="true"`) 와 이름을 `flex items-center gap-2` 로 나란히 둔다.
- 정보 묶음을 `ACard` 로 감싸지 않는다. 소제목과 여백(`gap-4`, 탭 내용 `pt-4`)으로 나눈다.
- `ALineTabs` 는 탭 목록과 패널을 나란히 그리므로 `div` 로 감싼다. 감싸지 않으면 바깥 `gap` 이 탭과 내용 사이에 더해진다.
- 탭 내용은 `ALineTabs` 기본 슬롯에 넣는다. `role="tabpanel"` 요소를 따로 만들지 않는다.
- 헤더의 삭제 버튼은 `secondary` 로 둔다. 실제로 지우는 `danger` 버튼은 확인 창 안에 있다.
- 요약 줄은 대시보드의 지표 줄과 같은 모양이다. 세 칸을 넘기지 않는다.
- 토스트는 `Teleport to="body"` 안의 고정 위치 컨테이너(`fixed right-6 bottom-6 z-(--z-modal)`)에 그리고 타이머로 지운다.
- 읽기 전용 표는 `:selectable="false"` 로 둔다.

## 흔한 실수

- 항목과 값을 표(`ADataTable`)로 그린다 → 한 건의 속성은 정의 목록으로 쓴다.
- 탭마다 카드 격자를 만든다.
- 삭제 버튼을 확인 없이 바로 실행한다.
- 주 버튼 옆에 채운 `danger` 버튼을 나란히 둔다.

## 코드

예시 데이터는 서버에서 받은 값으로 바꾼다. 문서 사이트의 같은 이름 페이지(`/patterns/detail`)에서 실제로 그려진 모습을 볼 수 있다.

```vue
<script setup>
// 상세 화면: 상태가 붙은 페이지 헤더, 요약 지표 줄, 탭으로 나눈 정보 묶음, 삭제 확인과 결과 토스트
// 정보 묶음은 카드로 감싸지 않고 소제목과 여백으로 나눈다
import { ref } from 'vue'
import {
  AAlertDialog,
  AAvatar,
  ABadge,
  ABreadcrumb,
  AButton,
  ADataTable,
  ADescriptionList,
  ALineTabs,
  AToast
} from '@mobigen/rnd-design-system'

// 예시 데이터. 실제 화면에서는 서버에서 받는다
const project = {
  code: 'RS-2025-02210',
  name: '의료 영상 판독 보조 AI 실증',
  status: '점검 필요',
  owner: '최유진',
  agency: '한국보건산업진흥원(KHIDI)',
  program: '의료 AI 실증 지원 사업',
  period: '2025-07-01 ~ 2028-06-30',
  year: '2 / 3차년도',
  budget: '1,450,000,000원',
  spend: 44,
  plan: 66,
  next: { label: '중간점검', date: '2026-12-31', due: 9 }
}
const members = [
  { id: 1, name: '최유진', role: '연구책임자', part: '총괄, 판독 모델 설계', rate: '40%' },
  { id: 2, name: '김하늘', role: '선임연구원', part: '영상 데이터 정제', rate: '100%' },
  { id: 3, name: '이도윤', role: '연구원', part: '판독 보조 화면 개발', rate: '80%' },
  { id: 4, name: '한지우', role: '연구원', part: '실증 기관 연계', rate: '60%' }
]
const memberColumns = [
  { key: 'name', label: '이름', width: '1fr' },
  { key: 'role', label: '역할', width: '1fr' },
  { key: 'part', label: '담당', width: '2fr' },
  { key: 'rate', label: '참여율', width: '100px', align: 'right' }
]
const history = [
  { at: '2026-12-20 14:10', who: '최유진', text: '2차년도 중간점검 자료를 올렸습니다.' },
  { at: '2026-11-02 09:30', who: '김하늘', text: '참여 인력에 한지우 연구원을 추가했습니다.' },
  { at: '2026-09-15 17:45', who: '최유진', text: '2차년도 사업비 집행 계획을 고쳤습니다.' }
]

const tabs = [
  { label: '개요', value: 'overview' },
  { label: '참여 인력', value: 'members' },
  { label: '변경 이력', value: 'history' }
]
const tab = ref('overview')

// 개요 탭의 항목. 라벨과 값을 짝지어 ADescriptionList 로 그린다
const fields = [
  { label: '과제 번호', value: project.code },
  { label: '사업명', value: project.program },
  { label: '전문기관', value: project.agency },
  { label: '수행 기간', value: project.period },
  { label: '총 사업비', value: project.budget },
  { label: '연구책임자', value: project.owner }
]

const confirmOpen = ref(false)
// AToast 는 모양만 그린다. 목록과 자동 사라짐은 호출부가 관리한다(ai/components/AToast.md)
const toasts = ref([])
function notify(toast) {
  const id = Date.now()
  toasts.value.push({ id, ...toast })
  setTimeout(() => (toasts.value = toasts.value.filter((t) => t.id !== id)), 4000)
}
function removeProject() {
  notify({ title: '과제를 삭제했습니다', variant: 'success' })
}
</script>

<template>
  <div class="flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface">
    <header class="flex items-end justify-between gap-6">
      <div class="flex flex-col gap-2">
        <ABreadcrumb :items="[{ label: '홈', href: '#' }, { label: '과제 목록', href: '#' }, { label: project.name }]" />
        <div class="flex items-center gap-3">
          <h1 class="m-0 text-3xl font-bold text-text-primary">{{ project.name }}</h1>
          <ABadge tone="danger">{{ project.status }}</ABadge>
        </div>
        <p class="m-0 text-base text-text-secondary">{{ project.agency }}, {{ project.year }}</p>
      </div>
      <!-- 삭제를 여는 버튼은 secondary 로 둔다. 실제로 지우는 danger 버튼은 확인 창 안에 있다.
           주 버튼 옆에 채운 danger 버튼을 나란히 두면 두 버튼이 서로 눈을 끈다 -->
      <div class="flex gap-2">
        <AButton variant="secondary" size="md" @click="confirmOpen = true">삭제</AButton>
        <AButton variant="primary" size="md">수정</AButton>
      </div>
    </header>

    <!-- 이 과제에서 가장 먼저 볼 숫자 세 개. 대시보드의 지표 줄과 같은 모양이다 -->
    <section aria-label="요약" class="grid grid-cols-3 border-y border-border-subtle">
      <div class="flex flex-col gap-2 py-5 pr-8">
        <span class="text-sm text-text-secondary">사업비 집행률</span>
        <span class="text-2xl font-bold tabular-nums text-text-primary">{{ project.spend }}%</span>
        <span class="text-sm text-status-warning-text">계획 {{ project.plan }}%보다 {{ project.plan - project.spend }}%p 낮음</span>
      </div>
      <div class="flex flex-col gap-2 py-5 px-8 border-l border-border-subtle">
        <span class="text-sm text-text-secondary">다음 일정</span>
        <span class="text-2xl font-bold tabular-nums text-status-danger-text">D-{{ project.next.due }}</span>
        <span class="text-sm text-text-secondary">{{ project.next.label }}, {{ project.next.date }}</span>
      </div>
      <div class="flex flex-col gap-2 py-5 pl-8 border-l border-border-subtle">
        <span class="text-sm text-text-secondary">참여 인력</span>
        <span class="text-2xl font-bold tabular-nums text-text-primary">{{ members.length }}명</span>
        <span class="text-sm text-text-secondary">연구책임자 {{ project.owner }}</span>
      </div>
    </section>

    <!-- ALineTabs 는 탭 목록과 패널을 나란히 그린다. 감싸지 않으면 바깥 gap 이 탭과 내용 사이에 끼어 간격이 벌어진다 -->
    <div>
      <ALineTabs v-model="tab" :tabs="tabs" aria-label="과제 정보">
        <template #default="{ value }">
          <div v-if="value === 'overview'" class="flex flex-col gap-4 pt-4">
            <h2 class="m-0 text-lg font-semibold text-text-primary">기본 정보</h2>
            <!-- 라벨과 값을 두 줄씩 세 칸으로 놓아 한 화면에 들어오게 한다 -->
            <ADescriptionList :items="fields" layout="vertical" :columns="3" />
          </div>

          <div v-else-if="value === 'members'" class="pt-4">
            <ADataTable :columns="memberColumns" :rows="members" :selectable="false" aria-label="참여 인력">
              <template #cell-name="{ value }">
                <span class="flex items-center gap-2 min-w-0">
                  <AAvatar :initials="value.slice(0, 1)" size="sm" aria-hidden="true" />
                  <span class="truncate">{{ value }}</span>
                </span>
              </template>
            </ADataTable>
          </div>

          <!-- 변경 이력은 왼쪽 세로선에 시점을 찍는 목록으로 그린다. 순서가 있는 내용이라 ol 을 쓴다 -->
          <ol v-else class="m-0 pt-4 pl-0 list-none">
            <li v-for="h in history" :key="h.at" class="relative flex flex-col gap-1 pb-6 pl-6 border-l border-border-subtle last:pb-0">
              <span class="absolute -left-1 top-1.5 size-2 rounded-full bg-action-primary" aria-hidden="true" />
              <span class="text-sm text-text-secondary tabular-nums">{{ h.at }}, {{ h.who }}</span>
              <span class="text-base text-text-primary">{{ h.text }}</span>
            </li>
          </ol>
        </template>
      </ALineTabs>
    </div>

    <AAlertDialog
      v-model="confirmOpen"
      title="이 과제를 삭제할까요?"
      description="참여 인력과 변경 이력도 함께 지워지며 되돌릴 수 없습니다."
      cancel-text="취소"
      confirm-text="삭제"
      confirm-variant="danger"
      @confirm="removeProject"
    />

    <Teleport to="body">
      <div class="fixed right-6 bottom-6 z-(--z-modal) flex flex-col items-end gap-3">
        <AToast
          v-for="t in toasts"
          :key="t.id"
          :title="t.title"
          :variant="t.variant"
          closable
          close-label="알림 닫기"
          @close="toasts = toasts.filter((x) => x.id !== t.id)"
        />
      </div>
    </Teleport>
  </div>
</template>
```
