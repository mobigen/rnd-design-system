<script setup>
import { ref } from 'vue'
import AFilterChip from '../../../../components/AFilterChip.vue'

const topics = ref(['의료'])
const topicOptions = [
  { label: '의료', count: 1240 },
  { label: '연구', count: 8 },
  { label: '건강검진', count: 0 }
]
function toggle(label) {
  topics.value = topics.value.includes(label) ? topics.value.filter((v) => v !== label) : [...topics.value, label]
}

const size = ref('전체')
const sizeOptions = ['전체', '1MB 미만', '1MB 이상']
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-2">
      <AFilterChip
        v-for="opt in topicOptions"
        :key="opt.label"
        :label="opt.label"
        :count="opt.count"
        :active="topics.includes(opt.label)"
        :disabled="opt.count === 0 && !topics.includes(opt.label)"
        @click="toggle(opt.label)"
      />
    </div>
    <div class="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="파일 크기">
      <AFilterChip v-for="opt in sizeOptions" :key="opt" radio :label="opt" :active="size === opt" @click="size = opt" />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <AFilterChip label="선택됨 + 비활성" :count="12" active disabled />
      <AFilterChip label="비활성" :count="0" disabled />
    </div>
    <span class="text-sm text-text-tertiary">주제: {{ topics.join(', ') || '없음' }} / 크기: {{ size }}</span>
  </div>
</template>
