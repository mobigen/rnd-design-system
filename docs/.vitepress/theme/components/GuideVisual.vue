<template>
  <!-- A2UI 동작 흐름: 서버, LLM, 렌더러, 사용자 사이를 메시지가 도는 모습 -->
  <div v-if="kind === 'a2ui-flow'" class="stage my-6 flex-col gap-5">
    <ol class="m-0! flex w-full list-none! items-stretch justify-center gap-1.5 p-0!">
      <template v-for="(n, i) in flow" :key="n.title">
        <li v-if="i > 0" aria-hidden="true" class="m-0! flex items-center text-icon-muted">
          <ArrowRight :size="18" :stroke-width="2" />
        </li>
        <li class="node m-0! flex min-w-0 flex-1 flex-col break-keep items-center gap-2 rounded-lg bg-bg-surface px-3 py-4 text-center">
          <span class="flex size-10 items-center justify-center rounded-full" :class="n.tone">
            <component :is="n.icon" aria-hidden="true" :size="20" :stroke-width="1.75" />
          </span>
          <span class="text-sm font-semibold text-text-primary">{{ n.title }}</span>
          <span class="text-xs leading-snug text-text-tertiary">{{ n.text }}</span>
        </li>
      </template>
    </ol>
    <!-- 버튼을 누르면 다시 서버로 돌아가는 길 -->
    <div class="flex items-center gap-2 text-xs text-text-secondary">
      <CornerDownLeft aria-hidden="true" :size="14" :stroke-width="2" class="text-action-primary" />
      버튼을 누르면 입력값이 담긴 <code class="text-2xs!">action</code> 메시지가 서버로 돌아갑니다
    </div>
  </div>

  <!-- 플레이그라운드에서 내 LLM 답 그려 보기: LLM 쪽 두 단계와 확인 화면의 세 영역 -->
  <div v-else-if="kind === 'a2ui-playground'" class="my-6 flex flex-col gap-3">
    <div class="grid gap-3 sm:grid-cols-2">
      <div v-for="s in llmSteps" :key="s.no" class="stage stage-step items-start justify-start gap-3">
        <span class="num">{{ s.no }}</span>
        <div class="flex min-w-0 flex-col gap-1">
          <span class="text-sm font-semibold text-text-primary">{{ s.title }}</span>
          <span class="text-xs leading-snug text-text-tertiary" v-html="s.text" />
        </div>
      </div>
    </div>

    <!-- 확인 화면(npm run dev)의 모형. 번호는 아래 단계와 같다 -->
    <figure class="m-0! overflow-hidden rounded-lg border border-border-default bg-bg-surface">
      <div class="flex items-center gap-1.5 border-b border-border-default bg-bg-canvas px-3 py-2">
        <span v-for="c in 3" :key="c" class="size-2 rounded-full bg-border-strong" aria-hidden="true" />
        <span class="ml-2 text-2xs text-text-tertiary">localhost:5173</span>
      </div>
      <div class="grid grid-cols-3 gap-px bg-border-default">
        <div class="panel">
          <span class="panel-title">JSONL 직접 입력</span>
          <div class="h-16 rounded-sm border border-border-default bg-bg-canvas p-2 font-mono text-2xs leading-tight text-text-tertiary">
            {"version":"v1.0",…<br />{"updateComponents":…
          </div>
          <span class="self-start rounded-sm bg-action-primary px-2 py-0.5 text-2xs font-medium text-text-inverse">적용</span>
          <span class="num num-pin">3</span>
        </div>
        <div class="panel">
          <span class="panel-title">렌더링 결과</span>
          <div class="flex flex-col gap-1.5">
            <span class="text-2xs text-text-secondary">회의실 예약</span>
            <span class="h-5 rounded-sm border border-border-default" />
            <span class="h-5 rounded-sm border border-border-default" />
            <span class="self-end rounded-sm bg-action-primary px-2 py-0.5 text-2xs font-medium text-text-inverse">예약</span>
          </div>
          <span class="num num-pin">4</span>
        </div>
        <div class="panel">
          <span class="panel-title">송신 메시지</span>
          <div class="rounded-sm bg-bg-canvas p-2 font-mono text-2xs leading-tight text-text-tertiary">
            {"action":{"name":<br />"book",…}}
          </div>
          <span class="panel-title">데이터 모델</span>
          <div class="rounded-sm bg-bg-canvas p-2 font-mono text-2xs leading-tight text-text-tertiary">{"date":"2026-12-24"}</div>
          <span class="num num-pin">5</span>
        </div>
      </div>
    </figure>

    <ol class="m-0! grid list-none! gap-3 p-0! sm:grid-cols-3">
      <li v-for="s in screenSteps" :key="s.no" class="m-0! flex gap-2.5">
        <span class="num">{{ s.no }}</span>
        <div class="flex flex-col gap-0.5">
          <span class="text-sm font-semibold text-text-primary">{{ s.title }}</span>
          <span class="text-xs leading-snug text-text-tertiary">{{ s.text }}</span>
        </div>
      </li>
    </ol>
  </div>

  <!-- LLM 결과 점검: 질문마다 피할 모습과 맞는 모습을 나란히 -->
  <div v-else-if="kind === 'llm-checks'" class="my-6 grid gap-3 sm:grid-cols-2">
    <div v-for="c in checks" :key="c.q" class="flex flex-col overflow-hidden rounded-lg border border-border-default last:sm:col-span-2">
      <div class="flex items-center gap-2.5 px-4 py-3">
        <component :is="c.icon" aria-hidden="true" :size="18" :stroke-width="1.75" class="shrink-0 text-action-primary" />
        <span class="text-sm font-semibold text-text-primary">{{ c.q }}</span>
      </div>
      <div class="mt-auto grid grid-cols-2 gap-px border-t border-border-default bg-border-default">
        <div v-for="side in ['bad', 'good']" :key="side" class="flex flex-col gap-1.5 bg-bg-canvas px-4 py-3">
          <span
            class="inline-flex items-center gap-1 text-2xs font-semibold"
            :class="side === 'bad' ? 'text-status-danger-text' : 'text-status-success-text'"
          >
            <component :is="side === 'bad' ? X : Check" aria-hidden="true" :size="12" :stroke-width="2.5" />
            {{ side === 'bad' ? '피할 것' : '맞음' }}
          </span>
          <div class="flex flex-wrap items-center gap-1.5">
            <template v-for="v in c[side]" :key="v">
              <span v-if="v === 'btn-primary'" class="mini-btn mini-primary">저장</span>
              <span v-else-if="v === 'btn-outline'" class="mini-btn mini-outline">취소</span>
              <code v-else class="text-2xs!">{{ v }}</code>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  Component,
  CornerDownLeft,
  LayoutTemplate,
  ListChecks,
  MousePointerClick,
  Palette,
  Server,
  ShieldAlert,
  SquareMousePointer,
  Tags,
  X
} from '@lucide/vue'

defineProps({
  /* a2ui-flow | a2ui-playground | llm-checks */
  kind: { type: String, required: true }
})

const flow = [
  { icon: Server, title: '서버', text: 'system-prompt.md 를 넣고 LLM 을 부릅니다', tone: 'bg-bg-canvas text-icon-default' },
  { icon: Bot, title: 'LLM', text: '화면 메시지(JSON)로 답합니다', tone: 'bg-tone-blue-bg text-action-primary' },
  { icon: LayoutTemplate, title: '렌더러', text: '디자인 시스템 컴포넌트로 그립니다', tone: 'bg-bg-canvas text-icon-default' },
  { icon: MousePointerClick, title: '사용자', text: '값을 넣고 버튼을 누릅니다', tone: 'bg-bg-canvas text-icon-default' }
]

const llmSteps = [
  {
    no: 1,
    title: '시스템 프롬프트를 LLM 에 붙여 넣기',
    text: '<code>a2ui/catalog/system-prompt.md</code> 를 새 대화에 붙여 넣고 만들 화면을 적습니다'
  },
  { no: 2, title: 'JSONL 답 복사', text: '코드 블록으로 왔으면 안쪽만 복사합니다' }
]

const screenSteps = [
  { no: 3, title: '붙여 넣고 적용', text: '오류가 나오면 그 문구를 LLM 에 보내 고칩니다' },
  { no: 4, title: '화면 확인', text: '가운데에 그려진 화면에서 값을 넣고 버튼을 눌러 봅니다' },
  { no: 5, title: '메시지 확인', text: '서버로 갈 action 과 입력값을 봅니다. 스키마 위반은 0건이어야 합니다' }
]

const checks = [
  { icon: Component, q: '버튼, 입력, 표, 대화상자를 컴포넌트로 만들었나요?', bad: ['<button class="…">'], good: ['<AButton>'] },
  { icon: Palette, q: '임의 값과 Primitive 색을 쓰지 않았나요?', bad: ['text-[13px]', 'bg-slate-100'], good: ['text-sm', 'bg-bg-surface'] },
  {
    icon: SquareMousePointer,
    q: '한 영역에 primary 버튼이 하나뿐인가요?',
    bad: ['btn-primary', 'btn-primary'],
    good: ['btn-outline', 'btn-primary']
  },
  { icon: Tags, q: '아이콘 버튼과 라벨 없는 입력에 이름이 있나요?', bad: ['<AButton icon-only>'], good: ['aria-label="삭제"'] },
  { icon: ShieldAlert, q: '되돌릴 수 없는 동작은 확인을 거치나요?', bad: ['누르면 바로 삭제'], good: ['danger', 'AAlertDialog'] },
  { icon: CalendarDays, q: '날짜와 숫자를 한 형식으로 썼나요?', bad: ['12/22', '2026.12.22'], good: ['2026-12-22', '1,240건'] },
  { icon: ListChecks, q: '빈 상태, 로딩, 오류 화면이 있나요?', bad: ['정상 데이터만'], good: ['AEmptyState', 'ASkeleton', 'AAlert'] }
]
</script>

<style scoped>
/* 그림을 놓는 옅은 무대. Icons, Layout 가이드와 같은 모양이다 */
.stage {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-canvas);
}
.stage-step {
  align-items: flex-start;
  justify-content: flex-start;
  padding: 16px 18px;
}
.node {
  box-shadow: var(--shadow-elevation-1);
}
/* 단계 번호 원. 모형 위에 얹을 때는 오른쪽 위에 고정한다 */
.num {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 9999px;
  background: var(--color-action-primary);
  color: var(--color-text-inverse);
  font-size: var(--text-xs);
  font-weight: 600;
}
.num-pin {
  position: absolute;
  top: 10px;
  right: 10px;
}
.panel {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  background: var(--color-bg-surface);
}
.panel-title {
  font-size: var(--text-2xs);
  font-weight: 600;
  color: var(--color-text-secondary);
}
/* 점검 카드 안의 작은 버튼 견본 */
.mini-btn {
  padding: 2px 10px;
  border-radius: var(--radius-sm);
  font-size: var(--text-2xs);
  font-weight: 500;
}
.mini-primary {
  background: var(--color-action-primary);
  color: var(--color-text-inverse);
}
.mini-outline {
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg-surface);
  color: var(--color-text-primary);
}
</style>
