<script setup>
import { ref } from 'vue'
import ANavigationMenu from '../../../../components/ANavigationMenu.vue'

const current = ref('dashboard')
const items = [
  { label: '대시보드', value: 'dashboard' },
  { label: '데이터 검색', value: 'data-search' },
  {
    label: '탐색',
    children: [
      { label: '주제 탐색', value: 'topics' },
      { label: '관계 탐색', value: 'relations' },
      { label: '준비 중', value: 'soon', disabled: true }
    ]
  },
  { label: '관리', value: 'admin', disabled: true }
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <ANavigationMenu v-model="current" :items="items" aria-label="주 메뉴" />
    <ANavigationMenu v-model="current" :items="items" aria-label="주 메뉴(하위 메뉴 너비 240px)" menu-width="240px" />
    <span class="text-sm text-text-tertiary">현재 위치: {{ current }} · 좌우 방향키로 항목 사이를 이동합니다</span>
  </div>
</template>
