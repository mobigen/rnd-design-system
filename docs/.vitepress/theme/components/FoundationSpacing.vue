<template>
  <div class="my-6">
    <div v-if="kind === 'spacing'" class="flex flex-col gap-2">
      <div v-for="t in list(spacing)" :key="t.name" class="flex items-center gap-4">
        <code class="w-28 shrink-0 text-2xs!">--{{ t.name }}</code>
        <div class="h-4 rounded-sm bg-action-primary" :style="{ width: t.value }" />
        <span class="text-2xs text-text-tertiary">{{ t.value }}</span>
      </div>
    </div>

    <div v-else-if="kind === 'sizing'" class="flex flex-wrap items-end gap-5">
      <div v-for="t in list(sizing).filter((x) => /^(control-height|row)-/.test(x.name))" :key="t.name" class="flex flex-col gap-1.5">
        <div class="w-24 rounded-sm border border-focus-ring bg-bg-surface-selected" :style="{ height: t.value }" />
        <code class="self-start text-2xs!">--{{ t.name }}</code>
        <span class="text-2xs text-text-tertiary">{{ t.value }}</span>
      </div>
    </div>

    <div v-else-if="kind === 'radius'" class="flex flex-wrap gap-5">
      <div v-for="t in list(radius)" :key="t.name" class="flex flex-col gap-1.5">
        <div class="w-18 h-18 border border-focus-ring bg-bg-surface-selected" :style="{ borderRadius: t.value }" />
        <code class="self-start text-2xs!">--{{ t.name }}</code>
        <span class="text-2xs text-text-tertiary">{{ t.value }}</span>
      </div>
    </div>

    <div v-else-if="kind === 'elevation'" class="flex flex-wrap gap-10 p-8 rounded-lg bg-bg-canvas">
      <div v-for="t in list(shadow)" :key="t.name" class="flex flex-col gap-3">
        <div class="w-28 h-18 rounded-md bg-bg-surface" :style="{ boxShadow: t.value }" />
        <code class="self-start text-2xs!">--{{ t.name }}</code>
      </div>
    </div>
  </div>
</template>

<script setup>
import spacing from '../../../../tokens/spacing.json'
import sizing from '../../../../tokens/sizing.json'
import radius from '../../../../tokens/radius.json'
import shadow from '../../../../tokens/shadow.json'

defineProps({ kind: { type: String, required: true } }) // spacing | sizing | radius | elevation

const list = (file) => Object.entries(file.tokens).map(([name, t]) => ({ name, value: t.value }))
</script>
