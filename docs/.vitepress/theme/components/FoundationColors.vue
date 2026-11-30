<template>
  <div class="flex flex-col gap-8 my-6">
    <section v-for="group in groups" :key="group.name" class="flex flex-col gap-3">
      <h3 class="m-0! text-md! font-semibold">{{ group.name }}</h3>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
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
 * tokens/colors.json · data-viz.json 을 그대로 읽어 그린다 — 토큰을 고치면 이 페이지도 따라 바뀐다.
 */
import colors from '../../../../tokens/colors.json'
import viz from '../../../../tokens/data-viz.json'

const props = defineProps({ layer: { type: String, default: 'primitive' } }) // primitive | semantic | viz

const refOf = (v) => v.match(/^\{(.+)\}$/)?.[1] ?? null
const all = Object.entries(props.layer === 'viz' ? viz.tokens : colors.tokens).map(([name, t]) => ({
  name,
  value: t.value,
  ref: refOf(t.value),
  group: props.layer === 'viz' ? 'Data Visualization' : t.group
}))
const wanted = all.filter((t) => props.layer === 'viz' || t.group.startsWith(props.layer === 'primitive' ? 'Primitive' : 'Semantic'))

const groups = []
for (const t of wanted) {
  const name = t.group.replace(/^(Primitive|Semantic) \/ /, '')
  let g = groups.find((x) => x.name === name)
  if (!g) groups.push((g = { name, tokens: [] }))
  g.tokens.push(t)
}
</script>
