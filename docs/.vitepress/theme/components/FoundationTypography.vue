<template>
  <div class="my-6 flex flex-col divide-y divide-border-default border-y border-border-default">
    <div v-for="s in steps" :key="s.step" class="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-4">
      <div class="w-40 shrink-0 flex flex-col gap-0.5">
        <code class="self-start text-2xs!">text-{{ s.step }}</code>
        <span class="text-2xs text-text-tertiary">{{ s.size }} / {{ s.line }} / {{ s.weight }}</span>
      </div>
      <p class="m-0! text-text-primary" :style="{ fontSize: s.size, lineHeight: s.line, fontWeight: s.weight }">
        다람쥐 헌 쳇바퀴에 타고파 RND 0123
      </p>
    </div>
  </div>
</template>

<script setup>
import typography from '../../../../tokens/typography.json'

const t = typography.tokens
const steps = Object.keys(t)
  .filter((k) => k.endsWith('-size'))
  .map((k) => k.match(/^text-(.+)-size$/)[1])
  .map((step) => ({ step, size: t[`text-${step}-size`].value, line: t[`text-${step}-line`].value, weight: t[`text-${step}-weight`].value }))
  .reverse()
</script>
