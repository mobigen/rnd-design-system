<script setup>
import { ref } from 'vue'
import ACombobox from '../../../../components/ACombobox.vue'

const format = ref('pdf')
const formats = [
  { value: 'pdf', label: 'PDF 문서' },
  { value: 'docx', label: 'Word 문서' },
  { value: 'xlsx', label: 'Excel 시트' }
]
const size = ref(20)
const cities = Array.from({ length: 40 }, (_, i) => `도시 ${i + 1}`)
const city = ref('')
const sizes = [
  { value: 10, label: '10개씩' },
  { value: 20, label: '20개씩' },
  { value: 50, label: '50개씩', disabled: true },
  { value: 100, label: '100개씩' }
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-4">
      <ACombobox v-model="format" :options="formats" />
      <span class="text-sm text-text-tertiary">value·label 객체 옵션: {{ format }}</span>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <ACombobox v-model="size" :options="sizes" width="120px" aria-label="페이지당 개수" />
      <span class="text-sm text-text-tertiary">숫자 값·비활성 옵션: {{ size }}</span>
    </div>
    <div class="overflow-hidden rounded-md border border-dashed border-border-strong p-3">
      <ACombobox v-model="city" placeholder="옵션 40개(목록 안 스크롤)" width="240px" :options="cities" />
    </div>
  </div>
</template>
