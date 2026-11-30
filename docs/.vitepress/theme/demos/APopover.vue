<script setup>
import { ref } from 'vue'
import APopover from '../../../../components/APopover.vue'
import ACalendar from '../../../../components/ACalendar.vue'
import AButton from '../../../../components/AButton.vue'

const open = ref(false)
const openBelow = ref(false)
const openEnd = ref(false)
const date = ref(new Date(2024, 0, 22))

function pick(value) {
  date.value = value
  open.value = false
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <APopover v-model="open" :panel-width="280" :panel-max-height="320">
      <template #trigger="{ toggle }">
        <AButton variant="secondary" @click="toggle">날짜 선택</AButton>
      </template>
      <template #content>
        <ACalendar :model-value="date" @update:model-value="pick" />
      </template>
    </APopover>
    <APopover v-model="openBelow" auto-focus :panel-width="240">
      <template #trigger="{ toggle }">
        <AButton variant="secondary" @click="toggle">자동 포커스 + 닫기 버튼</AButton>
      </template>
      <template #content="{ close }">
        <div class="flex flex-col gap-3 w-60 p-4 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2">
          <span class="text-sm text-text-primary">열리면 첫 버튼으로 포커스가 이동하고 Tab 이 패널 안에서 순환합니다.</span>
          <div class="flex justify-end gap-2">
            <AButton variant="secondary" @click="close">취소</AButton>
            <AButton variant="primary" @click="close">확인</AButton>
          </div>
        </div>
      </template>
    </APopover>
    <APopover v-model="openEnd" :panel-width="240">
      <template #trigger="{ toggle, open: isOpen }">
        <AButton variant="secondary" aria-haspopup="dialog" :aria-expanded="isOpen" @click="toggle">트리거에 aria-expanded 연결</AButton>
      </template>
      <template #content="{ close }">
        <div class="flex flex-col gap-3 w-60 p-4 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2">
          <span class="text-sm text-text-primary">Tab 을 누르면 트리거에서 패널 안으로, 패널 끝에서 트리거 다음 요소로 이어집니다.</span>
          <div class="flex justify-end">
            <AButton variant="secondary" @click="close">닫기</AButton>
          </div>
        </div>
      </template>
    </APopover>
    <span class="text-sm text-text-tertiary">선택한 날짜: {{ date.getFullYear() }}-{{ date.getMonth() + 1 }}-{{ date.getDate() }}</span>
  </div>
</template>
