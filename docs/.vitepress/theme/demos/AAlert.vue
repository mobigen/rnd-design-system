<script setup>
import { ref } from 'vue'
import AAlert from '../../../../components/AAlert.vue'
import AButton from '../../../../components/AButton.vue'

const showClosable = ref(true)
</script>

<template>
  <div class="flex flex-col gap-4 w-full max-w-xl">
    <AAlert variant="info" title="새 버전이 준비되었습니다." description="변경 사항은 릴리스 노트에서 확인할 수 있습니다." />
    <AAlert variant="success" title="저장이 완료되었습니다." description="변경한 설정이 바로 적용됩니다." />
    <AAlert variant="warning" title="구독이 3일 뒤 만료됩니다." description="서비스가 중단되지 않도록 갱신해 주세요.">
      <AButton variant="secondary">지금 갱신</AButton>
    </AAlert>
    <AAlert variant="danger" description="title 슬롯으로 제목에 마크업을 넣을 수 있습니다.">
      <template #title>업로드에 실패했습니다 <span class="font-medium">(3건)</span></template>
    </AAlert>
    <AAlert
      v-if="showClosable"
      closable
      title="닫을 수 있는 알림입니다."
      description="X 버튼을 누르면 close 이벤트가 발생합니다."
      @close="showClosable = false"
    />
    <div v-else>
      <AButton variant="secondary" @click="showClosable = true">닫은 알림 다시 보기</AButton>
    </div>
  </div>
</template>
