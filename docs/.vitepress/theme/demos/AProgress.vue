<script setup>
import { ref } from 'vue'
import AProgress from '../../../../components/AProgress.vue'
import AButton from '../../../../components/AButton.vue'

const value = ref(60)
</script>

<template>
  <div class="flex flex-col gap-4 w-60">
    <AProgress :value="value" aria-label="업로드 진행률" />
    <span class="text-sm text-text-tertiary">{{ value }}%</span>
    <div class="flex flex-wrap items-center gap-2">
      <AButton variant="secondary" :disabled="value <= 0" @click="value = Math.max(0, value - 20)">-20</AButton>
      <AButton variant="secondary" :disabled="value >= 100" @click="value = Math.min(100, value + 20)">+20</AButton>
    </div>
    <AProgress indeterminate aria-label="처리 중" />
    <span class="text-sm text-text-tertiary">진행률을 알 수 없는 상태 (막대가 왼쪽에서 오른쪽으로 지나갑니다)</span>
  </div>
</template>
