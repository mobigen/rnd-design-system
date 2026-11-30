<script setup>
import { ref } from 'vue'
import ASegmentedControl from '../../../../components/ASegmentedControl.vue'

const density = ref('comfortable')
const options = [
  { value: 'compact', label: '좁게' },
  { value: 'comfortable', label: '보통' },
  { value: 'spacious', label: '넓게' }
]

const view = ref('list')
const viewOptions = [
  { value: 'list', label: '목록' },
  { value: 'board', label: '보드', disabled: true },
  { value: 'table', label: '표' }
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <div>
      <ASegmentedControl v-model="density" :options="options" aria-label="밀도" />
    </div>
    <span class="text-sm text-text-tertiary">값: {{ density }}</span>
    <div>
      <ASegmentedControl v-model="view" :options="viewOptions" aria-label="보기 방식 (보드 비활성)" />
    </div>
    <span class="text-sm text-text-tertiary">값: {{ view }} 방향키는 비활성 옵션을 건너뜁니다.</span>
    <div>
      <ASegmentedControl v-model="density" :options="options" disabled aria-label="밀도 (전체 비활성)" />
    </div>
    <div>
      <ASegmentedControl v-model="density" :options="options" size="md" aria-label="밀도 (크기 md)" />
    </div>
  </div>
</template>
