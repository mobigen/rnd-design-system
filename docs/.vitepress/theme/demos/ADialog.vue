<script setup>
import { ref } from 'vue'
import ADialog from '../../../../components/ADialog.vue'
import AInput from '../../../../components/AInput.vue'
import AButton from '../../../../components/AButton.vue'

const open = ref(false)
const openTerms = ref(false)
const name = ref('RND 사용자')
const draft = ref('')

function show() {
  draft.value = name.value
  open.value = true
}
function save() {
  name.value = draft.value
  open.value = false
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <AButton variant="secondary" @click="show">프로필 편집</AButton>
    <AButton variant="secondary" @click="openTerms = true">긴 본문</AButton>
    <span class="text-sm text-text-tertiary">이름: {{ name }}</span>
    <ADialog v-model="open" title="프로필 편집" description="표시 이름을 바꿉니다." width="360px">
      <AInput v-model="draft" label="이름" />
      <template #footer="{ close }">
        <AButton variant="secondary" @click="close">취소</AButton>
        <AButton variant="primary" @click="save">저장</AButton>
      </template>
    </ADialog>
    <ADialog
      v-model="openTerms"
      title="이용 약관"
      description="배경 클릭과 Escape 로는 닫히지 않습니다."
      width="420px"
      show-close
      close-label="약관 닫기"
      :closable="false"
    >
      <p v-for="n in 60" :key="n" class="m-0 text-sm text-text-secondary">
        제{{ n }}조. 본문이 길면 제목과 하단 버튼은 고정되고 본문만 스크롤됩니다.
      </p>
      <template #footer="{ close }">
        <AButton variant="primary" @click="close">동의</AButton>
      </template>
    </ADialog>
  </div>
</template>
