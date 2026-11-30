<script setup>
import { ref } from 'vue'
import ACalendar from '../../../../components/ACalendar.vue'

const limited = ref(new Date(2024, 0, 12))
const min = new Date(2024, 0, 8)
const max = new Date(2024, 0, 26)

function format(d) {
  return d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : '미선택'
}
</script>

<template>
  <div class="flex flex-col gap-2">
    <ACalendar v-model="limited" :min="min" :max="max" />
    <span class="text-sm text-text-tertiary">min·max(1월 8일~26일): {{ format(limited) }}</span>
  </div>
</template>
