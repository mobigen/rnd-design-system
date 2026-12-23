<script setup>
import { ref, computed } from 'vue'
import ACheckbox from '../../../../components/ACheckbox.vue'

const items = ref([
  { label: '메일', on: true },
  { label: '문자', on: false },
  { label: '푸시', on: false }
])
const allOn = computed(() => items.value.every((i) => i.on))
const someOn = computed(() => items.value.some((i) => i.on))

function toggleAll(value) {
  items.value.forEach((i) => {
    i.on = value
  })
}
</script>

<template>
  <div class="flex flex-col gap-2">
    <span class="text-sm text-text-tertiary">전체 선택과 하위 항목이 연동됩니다. 일부만 선택하면 중간 상태가 됩니다</span>
    <ACheckbox :model-value="allOn" :indeterminate="someOn && !allOn" @update:model-value="toggleAll">전체 선택</ACheckbox>
    <ACheckbox v-for="item in items" :key="item.label" v-model="item.on" class="ml-6">{{ item.label }}</ACheckbox>
  </div>
</template>
