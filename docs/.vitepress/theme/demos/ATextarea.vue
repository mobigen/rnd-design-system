<script setup>
import { ref } from 'vue'
import ATextarea from '../../../../components/ATextarea.vue'
import AButton from '../../../../components/AButton.vue'

const message = ref('')
const note = ref('')
const required = ref('')
const requiredEl = ref(null)
</script>

<template>
  <div class="flex flex-col gap-4 w-80 max-w-full">
    <ATextarea v-model="message" label="글자 수 표시" placeholder="메시지를 입력하세요." />
    <ATextarea v-model="note" label="글자 수 제한" maxlength="100" name="note" hint="100자까지 입력할 수 있습니다." />
    <ATextarea ref="requiredEl" v-model="required" label="포커스 대상" placeholder="입력하세요" />
    <div>
      <AButton variant="secondary" size="md" @click="requiredEl?.focus()">위 입력에 포커스</AButton>
    </div>
    <span class="text-sm text-text-tertiary">글자 수: {{ message.length }}</span>
  </div>
</template>
