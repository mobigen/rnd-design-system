<script setup>
import { ref } from 'vue'
import AResourceList from '../../../../components/AResourceList.vue'
import ASegmentedControl from '../../../../components/ASegmentedControl.vue'
import { resources } from '../playground/resources.js'

const view = ref('grid')
const opened = ref('')
</script>

<template>
  <div class="flex flex-col gap-4 w-full">
    <div class="flex items-center justify-between gap-4">
      <span class="text-sm text-text-tertiary">{{ opened ? `열린 항목: ${opened}` : '항목을 누르면 open 이벤트가 옵니다.' }}</span>
      <ASegmentedControl
        v-model="view"
        aria-label="보기 방식"
        :options="[
          { value: 'grid', label: '카드' },
          { value: 'list', label: '목록' }
        ]"
      />
    </div>
    <AResourceList :items="resources" :view="view" aria-label="데이터 자원" @open="opened = $event.title" />
  </div>
</template>
