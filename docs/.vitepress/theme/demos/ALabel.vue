<script setup>
import { ref } from 'vue'
import ALabel from '../../../../components/ALabel.vue'
import AInput from '../../../../components/AInput.vue'

const value = ref('')
const owner = ref('')
</script>

<template>
  <div class="flex flex-col gap-4 w-60">
    <div class="flex flex-col gap-2">
      <ALabel html-for="demo-label-input">프로젝트 이름</ALabel>
      <AInput id="demo-label-input" v-model="value" placeholder="이름표를 누르면 포커스됩니다" />
    </div>
    <div class="flex flex-col gap-2">
      <ALabel html-for="demo-label-required" required>담당자</ALabel>
      <AInput id="demo-label-required" v-model="owner" required placeholder="필수 입력" />
    </div>
    <ALabel disabled>비활성</ALabel>
    <ALabel disabled required>비활성(필수)</ALabel>
  </div>
</template>
