<template>
  <span
    class="inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 font-sans font-semibold uppercase select-none"
    :class="[sizeClass, showImage ? 'bg-bg-surface-hover' : toneClass]"
    :role="showImage ? undefined : 'img'"
    :aria-label="showImage ? undefined : alt || undefined"
  >
    <img v-if="showImage" :src="src" :alt="alt" class="w-full h-full object-cover" @error="failed = true" />
    <template v-else-if="shortInitials">{{ shortInitials }}</template>
    <User v-else aria-hidden="true" :size="iconSize" :stroke-width="2" />
  </span>
</template>

<script>
/* 이니셜 배경으로 쓰는 분류 색. 배지의 분류 톤과 같은 토큰이다 */
const TONE_CLASS = {
  neutral: 'bg-tone-neutral-bg text-tone-neutral-text',
  primary: 'bg-tone-primary-bg text-tone-primary-text',
  blue: 'bg-tone-blue-bg text-tone-blue-text',
  indigo: 'bg-tone-indigo-bg text-tone-indigo-text',
  purple: 'bg-tone-purple-bg text-tone-purple-text',
  pink: 'bg-tone-pink-bg text-tone-pink-text',
  orange: 'bg-tone-orange-bg text-tone-orange-text',
  yellow: 'bg-tone-yellow-bg text-tone-yellow-text',
  lime: 'bg-tone-lime-bg text-tone-lime-text',
  teal: 'bg-tone-teal-bg text-tone-teal-text',
  brown: 'bg-tone-brown-bg text-tone-brown-text'
}
/* auto 일 때 돌려 쓰는 색. neutral 은 이름이 없는 아바타(사람 아이콘)용으로 남겨 둔다 */
const AUTO_TONES = Object.keys(TONE_CLASS).filter((t) => t !== 'neutral')
</script>

<script setup>
/**
 * 사용자를 나타내는 원형 표시. 이미지(src)가 없거나 불러오지 못하면 이니셜(initials),
 * 그것도 없으면 사람 아이콘으로 대체한다.
 */
import { ref, computed, watch } from 'vue'
import { User } from '@lucide/vue'

const props = defineProps({
  src: { type: String, default: '' },
  /* 이미지의 대체 텍스트이자, 이미지가 없을 때의 접근성 이름 */
  alt: { type: String, default: '' },
  initials: { type: String, default: '' },
  /* 이니셜 배경색. auto 는 이름(initials, 없으면 alt)에서 색을 정해 같은 사람은 늘 같은 색이 된다 */
  tone: {
    type: String,
    default: 'auto',
    validator: (v) => v === 'auto' || v in TONE_CLASS
  },
  /* sm 28 · md 32 · lg 40 · xl 56 · 2xl 80px. xl 이상은 프로필 화면처럼 사람을 크게 보여 줄 때 쓴다 */
  size: {
    type: String,
    default: 'lg',
    validator: (v) => ['sm', 'md', 'lg', 'xl', '2xl'].includes(v)
  }
})

const SIZE_CLASS = {
  sm: 'w-control-sm h-control-sm text-2xs',
  md: 'w-control-md h-control-md text-xs',
  lg: 'w-control-xl h-control-xl text-sm',
  xl: 'w-14 h-14 text-lg',
  '2xl': 'w-20 h-20 text-2xl'
}
const ICON_SIZE = { sm: 14, md: 16, lg: 20, xl: 28, '2xl': 40 }

const sizeClass = computed(() => SIZE_CLASS[props.size] || SIZE_CLASS.lg)
const iconSize = computed(() => ICON_SIZE[props.size] || ICON_SIZE.lg)

/* 원 밖으로 넘치지 않게 앞 2글자만 쓴다. Array.from 은 이모지 같은 글자가 중간에 잘리지 않게 하려는 것 */
const shortInitials = computed(() => Array.from(props.initials).slice(0, 2).join(''))

/* 같은 이름은 항상 같은 색이 되도록 글자 코드로 만든 해시 값으로 고른다. 난수를 쓰지 않아 서버 렌더링 결과와도 어긋나지 않는다 */
const toneClass = computed(() => {
  if (props.tone !== 'auto') return TONE_CLASS[props.tone]
  const seed = props.initials || props.alt
  if (!shortInitials.value || !seed) return TONE_CLASS.neutral
  const hash = Array.from(seed).reduce((acc, ch) => (acc * 31 + ch.codePointAt(0)) % 9973, 7)
  return TONE_CLASS[AUTO_TONES[hash % AUTO_TONES.length]]
})

const failed = ref(false)
const showImage = computed(() => !!props.src && !failed.value)

/* src 가 바뀌면 다시 시도한다 */
watch(
  () => props.src,
  () => {
    failed.value = false
  }
)
</script>
