<script setup>
import AAvatar from '../../../../components/AAvatar.vue'

const team = ['김지', '이서', '박민', '최윤']
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="flex items-center">
      <AAvatar
        v-for="(name, i) in team"
        :key="name"
        size="md"
        :initials="name"
        :alt="name"
        class="ring-2 ring-bg-surface"
        :class="i > 0 ? '-ml-2' : ''"
      />
    </div>
    <span class="text-sm text-text-tertiary">겹쳐 놓을 때는 호출부에서 ring 과 음수 여백을 줍니다</span>
  </div>
</template>
