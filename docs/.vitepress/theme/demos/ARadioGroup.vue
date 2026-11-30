<script setup>
import { ref } from 'vue'
import ARadioGroup from '../../../../components/ARadioGroup.vue'

const value = ref('comfortable')
const options = [
  { value: 'comfortable', label: '보통' },
  { value: 'compact', label: '좁게' },
  { value: 'disabled', label: '비활성', disabled: true }
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <ARadioGroup v-model="value" :options="options" aria-label="밀도" />
    <span class="text-sm text-text-tertiary">선택할 수 없는 옵션이 있는 그룹. 값: {{ value }}</span>
  </div>
</template>
