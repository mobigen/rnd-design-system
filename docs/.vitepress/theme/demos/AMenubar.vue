<script setup>
import { ref } from 'vue'
import AMenubar from '../../../../components/AMenubar.vue'

const menu = ref('파일')
const items = [{ label: '파일' }, { label: '편집' }, { label: '보기' }, { label: '도움말', disabled: true }]
</script>

<template>
  <div class="flex flex-col gap-4">
    <div>
      <AMenubar v-model="menu" :items="items" />
    </div>
    <span class="text-sm text-text-tertiary">value 없이 label 만 쓴 항목. 활성 항목: {{ menu }}</span>
  </div>
</template>
