<script setup>
// 로그인: 왼쪽 브랜드 면과 오른쪽 입력 영역, 아이디와 비밀번호, 로그인 유지, 실패 안내, 처리 중 표시
// 브랜드 색은 왼쪽 면 한 곳에만 쓴다. 입력 영역은 카드 없이 흰 바탕에 둔다
// 왼쪽 면은 화면 안쪽으로 들인 둥근 패널이다. 주 색 위에 밝은 빛과 어두운 빛을 번지게 깔아 깊이를 만들고,
// 아래쪽에 서비스 문장과 다가오는 마감 카드 3개를 둔다. 가장 급한 마감만 흰 카드로 앞세운다.
// 단색 면에 문장 한 줄만 두면 비어 보이기 때문이다. 장식은 모두 aria-hidden 이다
// 예시라 서버가 없다. 값을 넣고 로그인하면 늘 실패 안내를 보여 준다.
import { reactive, ref } from 'vue'
import { Layers } from '@lucide/vue'
import { AAlert, AButton, ACheckbox, AInput } from '@mobigen/rnd-design-system'

// 왼쪽 면의 마감 카드 내용. 로그인 전이라 실제 데이터 대신 서비스 소개용 예시를 쓴다. 첫 항목이 가장 급하다
const PREVIEW = [
  { name: '중간 평가 보고서 제출', meta: 'IITP 멀티모달 과제', due: 'D-3' },
  { name: '2분기 사업비 정산', meta: 'KEIT 설비 이상 탐지', due: 'D-7' },
  { name: '연차 실적 등록', meta: 'NIPA 민원 상담 에이전트', due: 'D-12' }
]

const form = reactive({ id: '', password: '', keep: false })
const errors = reactive({ id: '', password: '' })
const loading = ref(false)
const failed = ref(false)

function submit() {
  failed.value = false
  errors.id = form.id.trim() ? '' : '아이디를 입력해 주세요.'
  errors.password = form.password ? '' : '비밀번호를 입력해 주세요.'
  if (errors.id || errors.password) return
  loading.value = true
  setTimeout(() => {
    loading.value = false
    // 실패 원인을 "아이디 없음", "비밀번호 틀림"으로 나누어 알리지 않는다. 가입된 아이디를 알아내는 데 쓰일 수 있다
    failed.value = true
    form.password = ''
  }, 800)
}
</script>

<template>
  <div class="flex min-h-screen p-3 bg-bg-surface">
    <!-- 브랜드 면. 화면 가장자리에서 띄운 둥근 패널 -->
    <aside class="relative flex flex-col justify-between w-1/2 p-12 overflow-hidden rounded-xl bg-action-primary">
      <!-- 장식: 위쪽 밝은 빛, 아래 양 끝 어두운 빛. 글자가 놓이는 아래쪽이 어두워 흰 글자가 읽힌다 -->
      <div aria-hidden="true" class="pointer-events-none absolute inset-0">
        <span class="absolute -top-24 left-1/4 size-120 rounded-full bg-cover-blue-from opacity-90 blur-3xl" />
        <span class="absolute top-16 left-1/3 size-64 rounded-full bg-tone-blue-bg opacity-40 blur-3xl" />
        <span class="absolute -bottom-32 -right-24 size-120 rounded-full bg-nav-bg opacity-80 blur-3xl" />
        <span class="absolute -bottom-40 -left-32 size-96 rounded-full bg-nav-bg-active opacity-60 blur-3xl" />
      </div>

      <span class="relative flex items-center gap-2.5 text-md font-semibold text-text-inverse">
        <Layers :size="22" aria-hidden="true" />
        R&D 과제 관리
      </span>

      <div class="relative flex flex-col gap-8">
        <div class="flex flex-col items-start gap-4">
          <span class="px-3 py-1.5 rounded-full bg-bg-surface/20 text-sm font-medium text-text-inverse backdrop-blur-sm"
            >Vertical AI 플랫폼 연구센터</span
          >
          <p class="m-0 text-3xl font-bold text-text-inverse">연차, 사업비, 평가 일정을<br />한곳에서 관리합니다.</p>
          <p class="m-0 text-base text-nav-text-active">과제별 마감과 정산 현황을 놓치지 않도록 알려 드립니다.</p>
        </div>
        <!-- 다가오는 마감. 로그인하면 볼 내용을 짐작하게 한다 -->
        <ul class="m-0 p-0 list-none grid grid-cols-3 gap-3" aria-label="다가오는 마감 예시">
          <li
            v-for="(p, i) in PREVIEW"
            :key="p.name"
            class="flex flex-col justify-between gap-6 min-h-32 p-4 rounded-xl"
            :class="i === 0 ? 'bg-bg-surface shadow-elevation-2' : 'bg-bg-surface/15 border border-bg-surface/25 backdrop-blur-sm'"
          >
            <span
              class="self-start px-2 py-0.5 rounded-full text-xs font-semibold"
              :class="i === 0 ? 'bg-status-danger-bg text-status-danger-text' : 'bg-bg-surface/20 text-text-inverse'"
              >{{ p.due }}</span
            >
            <span class="flex flex-col gap-0.5">
              <span class="text-sm font-semibold" :class="i === 0 ? 'text-text-primary' : 'text-text-inverse'">{{ p.name }}</span>
              <span class="text-xs" :class="i === 0 ? 'text-text-tertiary' : 'text-nav-text-active'">{{ p.meta }}</span>
            </span>
          </li>
        </ul>
      </div>
    </aside>

    <main class="flex flex-1 flex-col items-center justify-center gap-6 p-12">
      <form class="flex flex-col gap-5 w-full max-w-sm" novalidate @submit.prevent="submit">
        <div class="flex flex-col gap-2 pb-2">
          <h1 class="m-0 text-2xl font-bold text-text-primary">로그인</h1>
          <p class="m-0 text-base text-text-secondary">연구센터 계정으로 로그인합니다.</p>
        </div>
        <AAlert
          v-if="failed"
          variant="danger"
          title="로그인하지 못했습니다"
          description="아이디 또는 비밀번호가 맞지 않습니다. 다시 확인해 주세요."
        />
        <AInput v-model="form.id" variant="filled" label="아이디" autocomplete="username" :error="errors.id" />
        <AInput
          v-model="form.password"
          variant="filled"
          label="비밀번호"
          type="password"
          autocomplete="current-password"
          :error="errors.password"
        />
        <div class="flex items-center justify-between">
          <ACheckbox v-model="form.keep">로그인 상태 유지</ACheckbox>
          <a
            href="#"
            class="text-sm text-link no-underline rounded-sm hover:text-link-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >비밀번호 찾기</a
          >
        </div>
        <AButton variant="primary" type="submit" :loading="loading" class="w-full">로그인</AButton>
      </form>
      <p class="m-0 w-full max-w-sm text-sm text-text-secondary">계정이 없으면 연구센터 관리자에게 요청합니다.</p>
    </main>
  </div>
</template>
