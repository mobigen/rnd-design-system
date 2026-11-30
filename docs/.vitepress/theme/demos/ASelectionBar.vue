<script setup>
import { ref } from 'vue'
import ASelectionBar from '../../../../components/ASelectionBar.vue'
import AButton from '../../../../components/AButton.vue'

const count = ref(0)
const downloaded = ref(0)
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <AButton variant="secondary" @click="count = count > 0 ? 0 : 2">
      {{ count > 0 ? '선택 비우기' : '2건 선택하기' }}
    </AButton>
    <AButton variant="secondary" :disabled="count === 0" @click="count += 1000">1,000건 더 선택</AButton>
    <span class="text-sm text-text-tertiary">선택 {{ count }}건 / 다운로드 {{ downloaded }}회 (툴바는 화면 하단에 뜹니다)</span>
    <ASelectionBar :count="count" clear-label="선택 해제" @clear="count = 0">
      <AButton variant="primary" @click="downloaded++">다운로드</AButton>
    </ASelectionBar>
  </div>
</template>
