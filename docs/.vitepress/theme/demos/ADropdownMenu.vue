<script setup>
import { ref } from 'vue'
import { User, CreditCard, Keyboard, Users, Cloud, LogOut } from '@lucide/vue'
import ADropdownMenu from '../../../../components/ADropdownMenu.vue'

const selected = ref('')
const sections = [
  [
    { label: '프로필', kbd: '⇧⌘P', icon: User },
    { label: '결제', kbd: '⌘B', icon: CreditCard },
    { label: '단축키', kbd: '⌘K', icon: Keyboard }
  ],
  [
    { label: '팀', icon: Users },
    { label: 'API', icon: Cloud, disabled: true }
  ],
  [{ label: '로그아웃', kbd: '⇧⌘Q', icon: LogOut }]
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <ADropdownMenu label="메뉴 열기" heading="내 계정" :sections="sections" @select="selected = $event.label" />
    <span class="text-sm text-text-tertiary">항목에 아이콘을 넣고 선택한 항목을 받습니다. 선택: {{ selected || '없음' }}</span>
  </div>
</template>
