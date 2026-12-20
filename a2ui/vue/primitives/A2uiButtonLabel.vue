<script setup>
import { provide } from 'vue'
import { IN_BUTTON } from './keys.js'

// A2UI Button 의 라벨은 자식 Text 가 그린다. Text 는 기본으로 text-text-primary 를 쓰므로
// 그대로 두면 primary 버튼의 흰 글자를 덮어 라벨이 보이지 않는다. 버튼 안이라는 것을 알려
// Text 가 버튼의 글자색과 크기를 따르게 한다.
provide(IN_BUTTON, true)
</script>

<template>
  <slot />
</template>
