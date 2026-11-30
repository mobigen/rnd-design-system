<script setup>
import { ref } from 'vue'
import AInput from '../../../../components/AInput.vue'
import AButton from '../../../../components/AButton.vue'

const code = ref('')
const codeInput = ref(null)
</script>

<template>
  <div class="flex flex-col gap-4 w-60">
    <AInput v-model="code" label="도움말·글자 수 제한" hint="6자까지 입력할 수 있습니다." maxlength="6" name="code" autocomplete="off" />
    <AInput ref="codeInput" model-value="노출 메서드 대상" aria-label="노출 메서드 대상" />
    <div class="flex flex-wrap items-center gap-2">
      <AButton variant="secondary" size="md" @click="codeInput?.focus()">focus</AButton>
      <AButton variant="secondary" size="md" @click="codeInput?.select()">select</AButton>
      <AButton variant="secondary" size="md" @click="codeInput?.blur()">blur</AButton>
    </div>
  </div>
</template>
