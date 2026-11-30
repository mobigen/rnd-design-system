<template>
  <div
    class="demo not-prose my-5 flex min-h-28 items-center justify-center rounded-lg border border-border-default bg-bg-surface p-8 text-base leading-normal"
  >
    <ClientOnly>
      <component :is="demo" v-if="demo" />
      <p v-else class="m-0 text-sm text-text-tertiary">"{{ name }}" 예시가 아직 없습니다.</p>
    </ClientOnly>
  </div>
</template>

<script setup>
/**
 * 컴포넌트 문서에 넣는 라이브 예시. demos/<name>.vue 를 브라우저에서만 불러와 그린다.
 */
import { computed, defineAsyncComponent } from 'vue'

const props = defineProps({ name: { type: String, required: true } })

const modules = import.meta.glob('../demos/*.vue')
const demo = computed(() => {
  const loader = modules[`../demos/${props.name}.vue`]
  return loader ? defineAsyncComponent(loader) : null
})
</script>
