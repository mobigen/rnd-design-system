<script setup>
import { ref } from 'vue'
import AAccordion from '../../../../components/AAccordion.vue'
import ABadge from '../../../../components/ABadge.vue'

const items = [
  { title: '접근성을 지원하나요?', content: '헤더는 버튼이고 aria-expanded, aria-controls 로 패널과 연결됩니다.' },
  { title: '여러 항목을 동시에 열 수 있나요?', content: 'multiple 을 켜면 여러 항목을 함께 열 수 있습니다.' },
  { title: '본문에 마크업을 넣을 수 있나요?', content: 'content 슬롯으로 넣을 수 있습니다.' }
]
const open = ref([0])
</script>

<template>
  <div class="flex flex-col gap-2 w-96 max-w-full">
    <span class="text-sm text-text-tertiary">v-model + title·content 슬롯에 배지 넣기. 열린 항목: {{ open.join(', ') || '없음' }}</span>
    <AAccordion v-model="open" multiple :items="items">
      <template #title="{ item, open: isOpen }">
        <span class="flex items-center gap-2">
          {{ item.title }}
          <ABadge v-if="isOpen" tone="success">열림</ABadge>
        </span>
      </template>
      <template #content="{ item, index }">
        <div class="flex items-center gap-2">
          <ABadge>{{ index + 1 }}</ABadge>
          <span>{{ item.content }}</span>
        </div>
      </template>
    </AAccordion>
  </div>
</template>
