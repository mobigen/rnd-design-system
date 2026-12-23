<template>
  <div class="my-6">
    <!-- 그리드 구성: 본문 영역 1200px(1440 - 사이드바 240)을 줄여 그린다. 여백 40, 열 사이 16, 열 12개 -->
    <figure v-if="kind === 'anatomy'" class="m-0 flex flex-col gap-5">
      <div class="stage">
        <div class="anatomy">
          <span class="hatch hatch-l" />
          <span class="hatch hatch-r" />
          <div class="anatomy-cols">
            <span v-for="n in 12" :key="n" class="anatomy-col" />
          </div>
          <span v-for="p in PINS" :key="p.n" class="pin" :style="{ left: p.left }">
            <span class="pin-num">{{ p.n }}</span>
          </span>
        </div>
      </div>
      <ol class="m-0 pl-5 flex flex-col gap-1 text-sm text-text-secondary">
        <li>
          <b class="text-text-primary font-semibold">여백(Margin) 40px</b>: 화면 가장자리와 첫 열 사이. 위쪽 막대도 같은 여백을 씁니다.
        </li>
        <li><b class="text-text-primary font-semibold">열(Column) 12개</b>: 요소를 놓는 자리. 화면이 넓어지면 열 폭이 늘어납니다.</li>
        <li><b class="text-text-primary font-semibold">열 사이(Gutter) 16px</b>: 화면 폭과 상관없이 고정입니다.</li>
      </ol>
    </figure>

    <!-- 앱 틀: 1440 x 760 비율로 줄여 그린다. 숫자는 토큰 값이다 -->
    <figure v-else-if="kind === 'shell'" class="m-0">
      <div class="stage">
        <div class="shell-dim"><span>화면 폭 1440 (최소 1280)</span></div>
        <div class="shell">
          <aside class="shell-nav">
            <span class="tag">사이드바 240</span>
            <span v-for="n in 6" :key="n" class="nav-line" :class="{ 'is-active': n === 2 }" />
          </aside>
          <div class="shell-main">
            <header class="shell-header">
              <span class="tag">위쪽 막대 64</span>
            </header>
            <div class="shell-body">
              <span class="hatch hatch-l"><span class="tag tag-v">여백 40</span></span>
              <span class="hatch hatch-r" />
              <div class="body-inner">
                <span class="block h-3 w-1/4 rounded-sm bg-text-primary opacity-80" />
                <div class="grid grid-cols-4 gap-2">
                  <span v-for="n in 4" :key="n" class="h-10 rounded-sm bg-tone-primary-bg" />
                </div>
                <div class="form-box">
                  <span class="tag">폼 최대 720</span>
                  <span v-for="n in 3" :key="n" class="block h-4 rounded-sm border border-solid border-border-default bg-bg-surface" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>

    <!-- 12열 위에 자주 쓰는 나눔 -->
    <div v-else-if="kind === 'grid'" class="flex flex-col gap-5">
      <div v-for="row in ROWS" :key="row.label" class="flex flex-col gap-2">
        <span class="text-sm text-text-secondary">{{ row.label }}</span>
        <div class="relative">
          <div class="grid grid-cols-12 gap-(--layout-gutter) absolute inset-0" aria-hidden="true">
            <span v-for="n in 12" :key="n" class="bg-bg-canvas rounded-sm" />
          </div>
          <div class="relative grid grid-cols-12 gap-(--layout-gutter)">
            <div
              v-for="(span, i) in row.spans"
              :key="i"
              class="h-12 flex items-center justify-center rounded-sm border border-solid border-focus-ring bg-bg-surface-selected text-xs text-tone-primary-text"
              :style="{ gridColumn: `span ${span} / span ${span}` }"
            >
              {{ span }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 해야 할 것과 하지 말 것 -->
    <div v-else-if="kind === 'dodont'" class="grid grid-cols-2 gap-x-6 gap-y-8">
      <figure v-for="c in CASES" :key="c.text" class="m-0 flex flex-col">
        <div class="stage stage-sm">
          <div class="mini">
            <div class="mini-cols" aria-hidden="true">
              <span v-for="n in 12" :key="n" />
            </div>
            <div class="mini-blocks">
              <span v-for="(b, i) in c.blocks" :key="i" class="mini-block" :class="c.ok ? 'is-ok' : 'is-bad'" :style="b" />
            </div>
          </div>
        </div>
        <span class="h-0.5" :class="c.ok ? 'bg-status-success-solid' : 'bg-status-danger-solid'" />
        <figcaption class="flex flex-col gap-1 pt-3">
          <span class="text-sm font-semibold" :class="c.ok ? 'text-status-success-text' : 'text-status-danger-text'">{{
            c.ok ? 'Do' : "Don't"
          }}</span>
          <span class="text-sm text-text-secondary">{{ c.text }}</span>
        </figcaption>
      </figure>
    </div>
  </div>
</template>

<script setup>
defineProps({ kind: { type: String, required: true } }) // anatomy | shell | grid | dodont

// 1200px 본문 기준 위치. 여백 가운데 20, 2번째 열 가운데 174, 6번째와 7번째 열 사이 600
const PINS = [
  { n: 1, left: `${(20 / 1200) * 100}%` },
  { n: 2, left: `${(174 / 1200) * 100}%` },
  { n: 3, left: '50%' }
]

const ROWS = [
  { label: '지표 4칸 (3 + 3 + 3 + 3)', spans: [3, 3, 3, 3] },
  { label: '카드 3칸 (4 + 4 + 4)', spans: [4, 4, 4] },
  { label: '본문과 보조 영역 (8 + 4)', spans: [8, 4] },
  { label: '입력 2칸 (6 + 6)', spans: [6, 6] }
]

// 열 경계에 맞는 나눔은 gridColumn 으로, 어긋난 나눔은 열과 상관없는 폭으로 그린다
const CASES = [
  {
    ok: true,
    text: '영역 경계를 열 경계에 맞춥니다. 본문 8열과 보조 영역 4열처럼 나눕니다.',
    blocks: [{ gridColumn: '1 / 9' }, { gridColumn: '9 / 13' }]
  },
  {
    ok: false,
    text: '열과 상관없는 폭(w-[613px] 같은 임의 값)으로 나누지 않습니다.',
    blocks: [
      { gridColumn: '1 / 13', width: '57%' },
      { gridColumn: '1 / 13', marginLeft: '60%', width: '40%' }
    ]
  },
  { ok: true, text: '입력 폼은 720px 안에 두고 남는 폭은 비웁니다.', blocks: [{ gridColumn: '1 / 8' }] },
  { ok: false, text: '넓은 화면에서 입력칸을 끝까지 늘리지 않습니다. 한 줄이 길어져 읽기 어렵습니다.', blocks: [{ gridColumn: '1 / 13' }] }
]
</script>

<style scoped>
/* 그림을 놓는 옅은 무대. 그림 안 흰 화면과 구분되도록 canvas 색을 깐다 */
.stage {
  position: relative;
  padding: 48px 40px 32px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-canvas);
}
.stage-sm {
  padding: 24px;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

/* 그리드 구성 */
.anatomy {
  position: relative;
  display: flex;
  height: 180px;
  padding: 0 calc(40 / 1200 * 100%);
  background: var(--color-bg-surface);
  box-shadow: var(--shadow-sm);
}
.anatomy-cols {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: calc(16 / 1120 * 100%);
}
.anatomy-col {
  background: color-mix(in srgb, var(--color-action-primary) 14%, transparent);
}
.pin {
  position: absolute;
  top: -30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  transform: translateX(-50%);
}
.pin::after {
  content: '';
  width: 1px;
  height: 10px;
  background: var(--color-text-primary);
}
.pin-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background: var(--color-text-primary);
  color: var(--color-text-inverse);
  font-size: 11px;
  font-weight: 600;
}

/* 앱 틀 */
.shell-dim {
  position: absolute;
  top: 20px;
  left: 40px;
  right: 40px;
  display: flex;
  justify-content: center;
  border-top: 1px solid var(--color-text-tertiary);
}
.shell-dim span {
  margin-top: -10px;
  padding: 0 8px;
  background: var(--color-bg-canvas);
  font-size: 12px;
  line-height: 18px;
  color: var(--color-text-secondary);
}
.shell {
  display: flex;
  aspect-ratio: 1440 / 760;
  background: var(--color-bg-surface);
  box-shadow: var(--shadow-sm);
}
.shell-nav {
  position: relative;
  width: calc(240 / 1440 * 100%);
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 48px 12px 12px;
  border-right: 1px solid var(--color-border-subtle);
}
.nav-line {
  height: 8px;
  border-radius: 4px;
  background: var(--color-border-default);
}
.nav-line.is-active {
  background: color-mix(in srgb, var(--color-action-primary) 30%, transparent);
}
.shell-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.shell-header {
  position: relative;
  height: calc(64 / 760 * 100%);
  min-height: 28px;
  border-bottom: 1px solid var(--color-border-subtle);
}
.shell-body {
  position: relative;
  flex: 1;
  padding: 20px calc(40 / 1200 * 100%);
}
.hatch {
  position: absolute;
  top: 0;
  bottom: 0;
  width: calc(40 / 1200 * 100%);
  background: repeating-linear-gradient(
    45deg,
    color-mix(in srgb, var(--color-status-danger-solid) 18%, transparent) 0 4px,
    transparent 4px 8px
  );
}
.hatch-l {
  left: 0;
}
.hatch-r {
  right: 0;
}
.body-inner {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.form-box {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: calc(720 / 1120 * 100%);
  padding: 26px 10px 10px;
  border: 1px dashed var(--color-focus-ring);
  border-radius: 6px;
}
.tag {
  position: absolute;
  top: 6px;
  left: 8px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--color-bg-inverse);
  color: var(--color-text-inverse);
  font-size: 11px;
  line-height: 16px;
  white-space: nowrap;
}
.tag-v {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(-90deg);
}

/* Do / Don't 작은 그림 */
.mini {
  position: relative;
  height: 96px;
  background: var(--color-bg-surface);
  box-shadow: var(--shadow-sm);
}
.mini-cols,
.mini-blocks {
  position: absolute;
  inset: 12px;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: 4px;
}
.mini-cols span {
  background: color-mix(in srgb, var(--color-action-primary) 8%, transparent);
}
.mini-block {
  grid-row: 1;
  border-radius: 3px;
}
.mini-block.is-ok {
  border: 1px solid var(--color-status-success-solid);
  background: color-mix(in srgb, var(--color-status-success-solid) 16%, transparent);
}
.mini-block.is-bad {
  border: 1px solid var(--color-status-danger-solid);
  background: color-mix(in srgb, var(--color-status-danger-solid) 16%, transparent);
}
</style>
