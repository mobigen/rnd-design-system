<script setup>
import { computed } from 'vue'

// A2UI Row, Column. 간격은 디자인 시스템 간격 스케일(4px 단위)에서 고정값을 쓴다.
// 에이전트가 간격을 정하지 않게 해 화면마다 간격이 흩어지지 않도록 한다.
const props = defineProps({
  direction: { type: String, default: 'column' },
  justify: { type: String, default: undefined },
  align: { type: String, default: undefined }
})

const JUSTIFY = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  spaceBetween: 'justify-between',
  spaceAround: 'justify-around',
  spaceEvenly: 'justify-evenly',
  stretch: 'justify-stretch'
}
const ALIGN = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' }

const classes = computed(() => [
  props.direction === 'row' ? 'flex flex-row flex-wrap gap-3' : 'flex flex-col gap-4',
  JUSTIFY[props.justify],
  ALIGN[props.align ?? (props.direction === 'row' ? 'center' : 'stretch')]
])
</script>

<template>
  <div :class="classes"><slot /></div>
</template>
