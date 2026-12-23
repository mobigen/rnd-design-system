<script setup>
import { ref } from 'vue'
import AAlertDialog from '../../../../components/AAlertDialog.vue'
import AButton from '../../../../components/AButton.vue'

const openDanger = ref(false)
const result = ref('아직 선택하지 않았습니다')
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <AButton variant="secondary" @click="openDanger = true">위험 동작 + 본문</AButton>
    <span class="text-sm text-text-tertiary">본문 슬롯에 목록을 넣고 버튼 선택 결과를 받습니다. 결과: {{ result }}</span>
    <AAlertDialog
      v-model="openDanger"
      title="프로젝트를 삭제하시겠습니까?"
      description="삭제하면 아래 항목이 함께 사라집니다."
      cancel-text="취소"
      confirm-text="삭제"
      confirm-variant="danger"
      width="440px"
      @cancel="result = '취소'"
      @confirm="result = '프로젝트 삭제 확인'"
    >
      <ul class="m-0 pl-5 list-disc">
        <li>문서 128개</li>
        <li>공유 링크 12개</li>
      </ul>
    </AAlertDialog>
  </div>
</template>
