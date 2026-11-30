<script setup>
import ABadge from '../../../../components/ABadge.vue'

const statusTones = [
  { tone: 'default', label: '기본' },
  { tone: 'success', label: '완료' },
  { tone: 'danger', label: '실패' },
  { tone: 'warning', label: '주의' },
  { tone: 'info', label: '안내' }
]
const categoryTones = [
  { tone: 'neutral', label: '중립' },
  { tone: 'primary', label: '강조' },
  { tone: 'blue', label: '파랑' },
  { tone: 'indigo', label: '남색' },
  { tone: 'purple', label: '보라' },
  { tone: 'pink', label: '분홍' },
  { tone: 'orange', label: '주황' },
  { tone: 'yellow', label: '노랑' },
  { tone: 'lime', label: '연두' },
  { tone: 'teal', label: '청록' },
  { tone: 'brown', label: '갈색' }
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-2">
      <ABadge v-for="t in statusTones" :key="t.tone" :tone="t.tone">{{ t.label }}</ABadge>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <ABadge v-for="t in categoryTones" :key="t.tone" :tone="t.tone">{{ t.label }}</ABadge>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <ABadge v-for="t in [...statusTones, ...categoryTones]" :key="t.tone" :tone="t.tone" size="sm">{{ t.label }}</ABadge>
    </div>
  </div>
</template>
