<script setup>
import { ref } from 'vue'
import ACard from '../../../../components/ACard.vue'
import AInput from '../../../../components/AInput.vue'
import AButton from '../../../../components/AButton.vue'

const name = ref('')
</script>

<template>
  <div class="flex flex-wrap items-start gap-4">
    <ACard title="프로젝트 만들기" description="이름을 정하면 바로 시작할 수 있습니다.">
      <AInput v-model="name" label="이름" placeholder="프로젝트 이름" />
      <template #footer>
        <AButton variant="secondary" @click="name = ''">취소</AButton>
        <AButton variant="primary" :disabled="!name">만들기</AButton>
      </template>
    </ACard>
    <ACard title="본문만 있는 카드">
      <p class="m-0 text-sm text-text-secondary">footer 슬롯을 넘기지 않으면 하단 영역은 그려지지 않습니다.</p>
    </ACard>
    <ACard title="그림자와 정렬" description="elevation 2, footer-align end, width 360px" :elevation="2" footer-align="end" width="360px">
      <p class="m-0 text-sm text-text-secondary">하단 버튼이 오른쪽으로 정렬됩니다.</p>
      <template #footer>
        <AButton variant="primary">확인</AButton>
      </template>
    </ACard>
  </div>
</template>
