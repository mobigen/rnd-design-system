<script setup>
import { ref } from 'vue'
import ALineTabs from '../../../../components/ALineTabs.vue'

const section = ref('members')
const sections = [
  { label: '구성원', value: 'members' },
  { label: '권한', value: 'roles' },
  { label: '초대', value: 'invites' }
]
</script>

<template>
  <div class="flex flex-col gap-4 w-full max-w-xl">
    <ALineTabs v-model="section" :tabs="sections" />
    <span class="text-sm text-text-tertiary">value 필드 사용: {{ section }}</span>
  </div>
</template>
