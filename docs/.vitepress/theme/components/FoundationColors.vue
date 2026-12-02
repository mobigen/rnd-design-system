<template>
  <!-- Primitive: 색상마다 단계를 한 줄 띠로 이어 보여 준다 -->
  <div v-if="layer === 'primitive'" class="my-6 flex flex-col gap-12">
    <section v-for="sec in palettes" :key="sec.title" class="flex flex-col gap-4">
      <div>
        <h3 class="m-0! text-md! font-semibold">{{ sec.title }}</h3>
        <p class="m-0! mt-1! text-sm text-text-secondary">{{ sec.desc }}</p>
      </div>
      <div class="overflow-x-auto">
        <!-- 단계가 적은 색은 두 열로 나란히 놓고, 이름을 띠 위에 둔다 -->
        <div class="min-w-[640px]" :class="sec.short ? 'grid grid-cols-2 gap-x-10 gap-y-8' : 'flex flex-col gap-6'">
          <div v-for="hue in sec.hues" :key="hue.name" class="flex" :class="sec.short ? 'flex-col gap-2' : 'gap-4'">
            <span class="shrink-0 text-sm font-semibold text-text-primary capitalize" :class="sec.short ? '' : 'w-16 pt-1'">{{
              hue.name
            }}</span>
            <div class="flex min-w-0 flex-1 flex-col gap-2">
              <div class="pal-strip flex h-16" :style="{ width: widthOf(sec, hue) }">
                <div v-for="s in hue.steps" :key="s.step" class="flex-1" :style="{ background: s.value }" :title="`--${s.name}`" />
              </div>
              <div class="flex" :style="{ width: widthOf(sec, hue) }">
                <div v-for="s in hue.steps" :key="s.step" class="flex min-w-0 flex-1 flex-col gap-0.5 pr-1">
                  <span class="text-xs font-semibold text-text-secondary">{{ s.step }}</span>
                  <span class="truncate text-2xs text-text-tertiary uppercase">{{ s.value }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <!-- Semantic · 데이터 시각화: 견본 카드 -->
  <div v-else class="my-6 flex flex-col gap-8">
    <section v-for="group in groups" :key="group.name" class="flex flex-col gap-3">
      <h3 class="m-0! text-md! font-semibold">{{ group.name }}</h3>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        <div v-for="t in group.tokens" :key="t.name" class="flex flex-col gap-1.5">
          <div class="h-14 rounded-md border border-border-default" :style="{ background: `var(--${t.name})` }" />
          <code class="self-start text-2xs!">--{{ t.name }}</code>
          <span class="text-2xs text-text-tertiary">{{ t.ref ? `→ ${t.ref}` : t.value }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
/**
 * tokens/colors.json · data-viz.json 을 그대로 읽어 그린다. 토큰을 고치면 이 페이지도 따라 바뀐다.
 */
import colors from '../../../../tokens/colors.json'
import viz from '../../../../tokens/data-viz.json'

const props = defineProps({ layer: { type: String, default: 'primitive' } }) // primitive | semantic | viz

/* 띠 한 칸의 폭 기준. 단계가 가장 많은 색(12단계)이 한 줄을 채우고, 단계가 적은 색은 같은 칸 폭으로 왼쪽부터 놓인다 */
const COLS = 12
/* 가장 긴 색이 이 단계 수 이하인 묶음은 두 열로 놓는다 */
const SHORT_MAX = 6

const SECTIONS = [
  { match: 'Primitive / Neutral', title: 'Neutral', desc: '글자, 면, 테두리 등 화면 대부분에 쓰는 회색입니다.' },
  { match: 'Primitive / Primary', title: 'Primary', desc: '주 버튼, 선택, 링크 등 강조 요소에 쓰는 대표 색입니다.' },
  { match: 'Primitive / Semantic state', title: 'Status', desc: '성공, 경고, 오류, 정보 상태를 나타내는 색입니다.' },
  { match: 'Primitive / Badge', title: 'Badge', desc: '배지와 태그에서 항목을 분류할 때 쓰는 색입니다.' }
]

const palettes = SECTIONS.map((sec) => {
  const hues = []
  for (const [name, t] of Object.entries(colors.tokens)) {
    if (!t.group?.startsWith(sec.match)) continue
    const m = name.match(/^color-([a-z]+)-(\d+)$/)
    if (!m) continue
    let hue = hues.find((h) => h.name === m[1])
    if (!hue) hues.push((hue = { name: m[1], steps: [] }))
    hue.steps.push({ name, step: m[2], value: t.value })
  }
  return { ...sec, hues, short: Math.max(...hues.map((h) => h.steps.length)) <= SHORT_MAX }
}).filter((sec) => sec.hues.length)

/* 긴 띠는 칸 폭을 COLS 기준으로 맞추고, 두 열로 놓은 짧은 띠는 열 폭을 채운다 */
const widthOf = (sec, hue) => (sec.short ? '100%' : `${(hue.steps.length / COLS) * 100}%`)

const refOf = (v) => v.match(/^\{(.+)\}$/)?.[1] ?? null
const all = Object.entries(props.layer === 'viz' ? viz.tokens : colors.tokens).map(([name, t]) => ({
  name,
  value: t.value,
  ref: refOf(t.value),
  group: props.layer === 'viz' ? 'Data Visualization' : t.group
}))
const wanted = all.filter((t) => props.layer === 'viz' || t.group.startsWith('Semantic'))

const groups = []
for (const t of wanted) {
  const name = t.group.replace(/^(Primitive|Semantic) \/ /, '')
  let g = groups.find((x) => x.name === name)
  if (!g) groups.push((g = { name, tokens: [] }))
  g.tokens.push(t)
}
</script>

<style scoped>
/* 0, 50 처럼 배경과 비슷한 색도 띠 경계가 보이도록 칸 위에 테두리를 겹친다 */
.pal-strip {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-lg, 10px);
}
.pal-strip::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--color-border-default);
  border-radius: inherit;
  pointer-events: none;
}
</style>
