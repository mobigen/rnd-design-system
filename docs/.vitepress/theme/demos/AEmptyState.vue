<script setup>
import { ref } from 'vue'
import { Lock, SearchX } from '@lucide/vue'
import AEmptyState from '../../../../components/AEmptyState.vue'
import AButton from '../../../../components/AButton.vue'

const cleared = ref(0)
</script>

<template>
  <div class="flex flex-col gap-4 w-full max-w-xl">
    <div class="flex flex-wrap items-start gap-4">
      <div class="w-60">
        <AEmptyState size="sm" :icon="Lock" description="상위 조건을 선택하면 열립니다" />
      </div>
      <div class="w-60">
        <AEmptyState size="sm" :icon="Lock" title="잠긴 필터" description="sm 에서도 제목을 넘길 수 있습니다" />
      </div>
    </div>
    <AEmptyState
      :icon="SearchX"
      title="조건에 해당하는 파일이 없습니다"
      :description="'적용된 조건이 서로 맞지 않을 수 있습니다.\n조건을 줄여 다시 검색해 보세요.'"
    >
      <AButton variant="secondary" @click="cleared++">조건 모두 해제</AButton>
    </AEmptyState>
    <AEmptyState :bordered="false" :icon="SearchX" title="테두리 없는 빈 상태" description="bordered 를 끄면 점선이 사라집니다." />
    <AEmptyState title="아이콘 없는 빈 상태" description="icon 을 넘기지 않으면 문구만 표시됩니다." />
    <span class="text-sm text-text-tertiary">해제 버튼 클릭: {{ cleared }}회</span>
  </div>
</template>
