<script setup>
// A2UI Divider. 장식용 선이라 접근성 트리에서는 구분선으로만 알린다.
defineProps({
  axis: { type: String, default: 'horizontal' }
})
</script>

<template>
  <hr v-if="axis === 'vertical'" class="self-stretch w-px h-auto border-0 bg-border-default" aria-orientation="vertical" />
  <hr v-else class="w-full border-0 border-t border-border-default" />
</template>
