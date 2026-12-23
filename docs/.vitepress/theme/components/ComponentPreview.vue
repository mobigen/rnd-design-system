<template>
  <div ref="box" class="relative flex h-full w-full items-center justify-center overflow-hidden">
    <!-- 크기를 재서 칸에 맞게 줄인다. transform 으로 줄여도 클릭, 입력, 키보드는 그대로 동작한다 -->
    <div
      ref="content"
      class="shrink-0 origin-center"
      :class="[fill ? '' : config.width || '', config.trigger || config.toggle ? 'flex flex-col items-center gap-3' : '']"
      :style="{ width: fill ? FILL_WIDTH + 'px' : undefined, transform: `scale(${scale})` }"
    >
      <AButton v-if="config.trigger" variant="secondary" @click="models.modelValue = true">{{ config.trigger }}</AButton>
      <AButton
        v-if="config.toggle"
        variant="secondary"
        :aria-pressed="Boolean(values[config.toggle.prop])"
        @click="values[config.toggle.prop] = values[config.toggle.prop] ? 0 : config.toggle.value"
        >{{ config.toggle.label }}</AButton
      >
      <Live />
    </div>
  </div>
</template>

<script setup>
/**
 * All Components 카드의 썸네일. 컴포넌트 문서의 옵션 패널과 같은 설정(playground/configs.js)의
 * 처음 값으로 실제 컴포넌트를 그린다. 그림이 아니라 진짜 컴포넌트라 눌러 보고 입력해 볼 수 있다.
 */
import { computed, h, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import AButton from '../../../../components/AButton.vue'
import configs from '../playground/configs.js'
import { buildBound, buildSlots, initialModels, initialValues } from '../playground/state.js'

const props = defineProps({ name: { type: String, required: true } })
const config = configs[props.name]

/* 부모 폭을 채우는(w-full) 컴포넌트는 이 폭으로 그린 뒤 줄인다 */
const FILL_WIDTH = 380
const fill = (config.width ?? '').includes('w-full')

const values = reactive(initialValues(config))
const models = reactive(initialModels(config))
const ctx = { values, models }
const bound = computed(() => buildBound(config, values, models, ctx))
const slots = computed(() => buildSlots(config, values, ctx, config.slot))
/* 슬롯 렌더 함수를 그대로 넘기려고 템플릿 대신 렌더 함수로 그린다 */
const Live = () => h(config.component, bound.value, slots.value)

/* 칸에 들어가도록 줄이는 비율. 키우지는 않는다. 안쪽 여백(PAD)만큼 덜 쓴다 */
const PAD = 24
const box = ref(null)
const content = ref(null)
const scale = ref(1)
function fit() {
  if (!box.value || !content.value) return
  const w = content.value.offsetWidth
  const hgt = content.value.offsetHeight
  if (!w || !hgt) return
  scale.value = Math.min(1, (box.value.clientWidth - PAD) / w, (box.value.clientHeight - PAD) / hgt)
}
let observer
onMounted(() => {
  fit()
  observer = new ResizeObserver(fit)
  observer.observe(box.value)
  observer.observe(content.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
