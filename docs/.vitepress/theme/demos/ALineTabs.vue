<script setup>
import { ref } from 'vue'
import ALineTabs from '../../../../components/ALineTabs.vue'

const section = ref('members')
const sections = [
  { label: '구성원', value: 'members' },
  { label: '권한', value: 'roles' },
  { label: '초대', value: 'invites' }
]
const panels = {
  members: '팀에 속한 구성원 목록을 보여 줍니다.',
  roles: '구성원별 역할과 권한을 관리합니다.',
  invites: '보낸 초대와 수락 여부를 확인합니다.'
}
const many = ref('8')
const manyTabs = ['개요', '데이터셋', '전처리', '학습', '평가', '배포', '모니터링', '로그', '설정', '권한'].map((label, i) => ({
  label,
  value: String(i + 1)
}))
</script>

<template>
  <div class="flex flex-col gap-4 w-full max-w-xl">
    <div>
      <ALineTabs v-model="section" :tabs="sections" aria-label="팀 설정">
        <template #default="{ value }">
          <p class="m-0 text-sm text-text-secondary">{{ panels[value] }}</p>
        </template>
      </ALineTabs>
    </div>
    <span class="text-sm text-text-tertiary">패널 슬롯 사용, 선택 값: {{ section }}</span>
    <div class="w-72 max-w-full">
      <ALineTabs v-model="many" :tabs="manyTabs" aria-label="파이프라인 단계" />
    </div>
    <span class="text-sm text-text-tertiary">폭을 넘치는 탭은 가로로 스크롤되고, 선택된 탭이 보이는 위치로 옮겨집니다</span>
  </div>
</template>
