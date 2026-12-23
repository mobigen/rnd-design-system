<script setup>
// 입력 폼: 섹션으로 나눈 입력, 제출할 때 검사, 오류 요약, 저장 중 표시, 저장 결과 알림
// 섹션은 카드 대신 왼쪽 소제목 칸과 오른쪽 입력 칸으로 나누고, 섹션 사이에 가는 선을 둔다
import { reactive, ref } from 'vue'
import {
  AAlert,
  ABreadcrumb,
  AButton,
  ADatePicker,
  AFormField,
  AInput,
  ANumberInput,
  ARadioGroup,
  ASelect,
  ATextarea
} from '@mobigen/rnd-design-system'

const AGENCY_OPTIONS = [
  { value: 'iitp', label: '정보통신기획평가원(IITP)' },
  { value: 'keit', label: '한국산업기술기획평가원(KEIT)' },
  { value: 'nia', label: '한국지능정보사회진흥원(NIA)' },
  { value: 'nipa', label: '정보통신산업진흥원(NIPA)' }
]
const VISIBILITY_OPTIONS = [
  { value: 'team', label: '참여 인력만' },
  { value: 'org', label: '연구센터 전체' }
]

// 빈 값의 모양을 컴포넌트에 맞춘다: 글자는 '', 날짜와 숫자는 null
const form = reactive({
  name: '',
  agency: '',
  summary: '',
  start: null,
  end: null,
  budget: null,
  visibility: 'team'
})
const errors = reactive({})
const saving = ref(false)
const saved = ref(false)

// 검사는 제출할 때 한 번에 한다. 입력 중에 오류를 띄우면 다 쓰기도 전에 빨간 글자가 나오기 때문이다
function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.name.trim()) errors.name = '과제명을 입력해 주세요.'
  else if (form.name.length > 50) errors.name = '과제명은 50자 이하로 줄여 주세요.'
  if (!form.agency) errors.agency = '전문기관을 골라 주세요.'
  if (!form.start || !form.end) errors.period = '시작일과 종료일을 모두 골라 주세요.'
  if (form.budget === null) errors.budget = '총 사업비를 입력해 주세요. 미정이면 0을 입력합니다.'
  return Object.keys(errors).length === 0
}

function submit() {
  saved.value = false
  if (!validate()) return
  saving.value = true
  // 예시라 저장 요청 대신 잠시 기다린다
  setTimeout(() => {
    saving.value = false
    saved.value = true
  }, 800)
}
</script>

<template>
  <div class="flex flex-col gap-8 px-(--layout-margin) py-8 bg-bg-surface">
    <header class="flex flex-col gap-2">
      <ABreadcrumb :items="[{ label: '홈', href: '#' }, { label: '과제 목록', href: '#' }, { label: '과제 등록' }]" />
      <h1 class="m-0 text-3xl font-bold text-text-primary">과제 등록</h1>
      <p class="m-0 text-base text-text-secondary">협약을 맺은 과제의 기본 정보를 등록합니다. 별표(*) 항목은 꼭 입력해야 합니다.</p>
    </header>

    <form class="flex flex-col" novalidate @submit.prevent="submit">
      <div class="flex flex-col gap-3 pb-6 empty:hidden">
        <AAlert
          v-if="Object.keys(errors).length"
          variant="danger"
          title="입력하지 않은 항목이 있습니다"
          :description="`${Object.keys(errors).length}개 항목을 확인해 주세요.`"
        />
        <AAlert v-if="saved" variant="success" title="과제를 등록했습니다" closable close-label="알림 닫기" @close="saved = false" />
      </div>

      <section aria-labelledby="sec-basic" class="flex gap-10 py-8 border-t border-border-subtle">
        <div class="flex flex-col gap-1 w-64 shrink-0">
          <h2 id="sec-basic" class="m-0 text-lg font-semibold text-text-primary">기본 정보</h2>
          <p class="m-0 text-sm text-text-secondary">협약서에 적힌 과제명과 전문기관을 그대로 씁니다.</p>
        </div>
        <div class="flex flex-col gap-5 flex-1 max-w-(--content-max-width-form)">
          <AInput v-model="form.name" label="과제명" required :error="errors.name" hint="50자 이하로 씁니다." />
          <ASelect
            v-model="form.agency"
            label="전문기관"
            placeholder="전문기관 선택"
            :options="AGENCY_OPTIONS"
            required
            :error="errors.agency"
          />
          <ATextarea v-model="form.summary" label="과제 개요" rows="4" hint="연구 목표와 기대 효과를 3~5문장으로 씁니다." />
        </div>
      </section>

      <section aria-labelledby="sec-budget" class="flex gap-10 py-8 border-t border-border-subtle">
        <div class="flex flex-col gap-1 w-64 shrink-0">
          <h2 id="sec-budget" class="m-0 text-lg font-semibold text-text-primary">기간과 사업비</h2>
          <p class="m-0 text-sm text-text-secondary">전체 수행 기간과 총 사업비입니다. 연차별 금액은 등록한 뒤 나눕니다.</p>
        </div>
        <div class="flex flex-col gap-5 flex-1 max-w-(--content-max-width-form)">
          <ADatePicker
            v-model:start="form.start"
            v-model:end="form.end"
            range
            label="수행 기간"
            placeholder="기간 선택"
            required
            locale="ko-KR"
            :error="errors.period"
          />
          <ANumberInput
            v-model="form.budget"
            label="총 사업비"
            unit="원"
            align="right"
            :min="0"
            :step="1000000"
            required
            :error="errors.budget"
            increment-label="사업비 늘리기"
            decrement-label="사업비 줄이기"
          />
          <!-- 라디오 묶음은 라벨 기능이 없어 AFormField 로 감싸고 라벨과 도움말을 직접 연결한다 -->
          <AFormField label="공개 범위" hint="나중에 바꿀 수 있습니다.">
            <template #default="{ labelId, describedBy }">
              <ARadioGroup
                v-model="form.visibility"
                :options="VISIBILITY_OPTIONS"
                orientation="horizontal"
                :aria-labelledby="labelId"
                :aria-describedby="describedBy"
              />
            </template>
          </AFormField>
        </div>
      </section>

      <div class="flex justify-end gap-2 pt-6 border-t border-border-subtle">
        <AButton variant="secondary" size="md">취소</AButton>
        <AButton variant="primary" size="md" type="submit" :loading="saving">등록</AButton>
      </div>
    </form>
  </div>
</template>
