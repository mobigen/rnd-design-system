<script setup>
import { ref } from 'vue'
import ASwitch from '../../../../components/ASwitch.vue'
import AButton from '../../../../components/AButton.vue'

const marketing = ref(true)
const weekly = ref(false)
const submitted = ref('')

function onSubmit(e) {
  const data = new FormData(e.target)
  submitted.value = `marketing=${data.get('marketing') ?? '(없음)'}, weekly=${data.get('weekly') ?? '(없음)'}`
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <form class="flex flex-wrap items-center gap-4" @submit.prevent="onSubmit">
      <ASwitch v-model="marketing" name="marketing" value="agree">마케팅 수신 (꺼지면 값 없음)</ASwitch>
      <ASwitch v-model="weekly" name="weekly" value="yes" off-value="no">주간 요약 (꺼지면 no 제출)</ASwitch>
      <AButton type="submit" variant="secondary" size="md">제출</AButton>
    </form>
    <span class="text-sm text-text-tertiary">제출된 값: {{ submitted || '아직 제출하지 않음' }}</span>
  </div>
</template>
