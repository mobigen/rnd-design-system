<script setup>
import { ref } from 'vue'
import AChoiceCard from '../../../../components/AChoiceCard.vue'

const value = ref('standard')
const options = [
  { value: 'standard', title: '표준', description: '일반 작업에 맞는 기본 구성입니다.' },
  { value: 'performance', title: '고성능', description: '대용량 작업을 빠르게 처리합니다.' },
  { value: 'dedicated', title: '전용', description: '현재 리전에서 이용할 수 없습니다.', disabled: true }
]
</script>

<template>
  <div class="flex flex-col gap-4 max-w-full">
    <div class="w-96 max-w-full">
      <AChoiceCard v-model="value" :options="options" aria-label="구성 선택" />
    </div>
    <AChoiceCard v-model="value" :options="options" orientation="horizontal" aria-label="구성 선택 (가로)" />
    <span class="text-sm text-text-tertiary">값: {{ value }}</span>
    <div class="w-96 max-w-full">
      <AChoiceCard v-model="value" :options="options" disabled aria-label="구성 선택 (전체 비활성)" />
    </div>
  </div>
</template>
