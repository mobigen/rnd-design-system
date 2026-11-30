<script setup>
import { ref } from 'vue'
import ASlider from '../../../../components/ASlider.vue'

const value = ref(50)
const stepped = ref(40)
const shown = ref(30)
</script>

<template>
  <div class="flex flex-col gap-4 w-60">
    <ASlider v-model="value" aria-label="값" />
    <span class="text-sm text-text-tertiary">값: {{ value }}</span>
    <ASlider v-model="stepped" :min="0" :max="200" :step="20" aria-label="20 단위 값" />
    <span class="text-sm text-text-tertiary">0~200, 20 단위: {{ stepped }}</span>
    <ASlider v-model="shown" show-value aria-label="값 표시" />
    <ASlider v-model="shown" show-value :format-value="(v) => `${v}%`" aria-label="값 표시 (단위)" />
    <ASlider :model-value="50" disabled aria-label="비활성" />
    <ASlider :model-value="50" show-value disabled aria-label="비활성(값 표시)" />
  </div>
</template>
