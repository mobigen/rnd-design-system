<template>
  <div class="flex flex-col items-center gap-4 px-6 py-24 text-center">
    <p class="m-0 text-3xl font-semibold text-text-primary">페이지를 찾을 수 없습니다</p>
    <p class="m-0 text-base text-text-secondary">주소가 바뀌었거나 없는 페이지입니다.</p>
    <a :href="withBase('/')" class="text-base text-link">홈으로</a>
  </div>
</template>

<script setup>
import { withBase } from 'vitepress'
</script>
