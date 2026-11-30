<script setup>
import { ref } from 'vue'
import ASelect from '../../../../components/ASelect.vue'
import AButton from '../../../../components/AButton.vue'

const fruit = ref('')
const options = ['사과', '바나나', '체리']

const plan = ref('basic')
const requiredEl = ref(null)
const planOptions = [
  { value: 'basic', label: '기본' },
  { value: 'pro', label: '프로' },
  { value: 'enterprise', label: '엔터프라이즈 (선택 불가)', disabled: true }
]
</script>

<template>
  <div class="flex flex-col gap-4 w-60">
    <ASelect v-model="plan" label="비활성 옵션·도움말" name="plan" :options="planOptions" hint="일부 요금제는 선택할 수 없습니다." />
    <ASelect ref="requiredEl" v-model="fruit" label="포커스 대상" placeholder="옵션을 선택하세요" :options="options" />
    <div>
      <AButton variant="secondary" size="md" @click="requiredEl?.focus()">위 선택에 포커스</AButton>
    </div>
    <span class="text-sm text-text-tertiary">요금제: {{ plan }}</span>
  </div>
</template>
