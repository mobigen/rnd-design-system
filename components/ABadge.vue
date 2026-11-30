<template>
  <span
    class="inline-flex items-center rounded-full font-sans"
    :class="[
      size === 'sm' ? 'px-2 py-0.5 text-2xs' : 'px-2.5 py-1 text-xs',
      {
        'bg-bg-inverse text-text-inverse': tone === 'default',
        'bg-status-success-bg text-status-success-text': tone === 'success',
        'bg-status-danger-bg text-status-danger-text': tone === 'danger',
        'bg-status-warning-bg text-status-warning-text': tone === 'warning',
        'bg-status-info-bg text-status-info-text': tone === 'info',
        'bg-tone-neutral-bg text-tone-neutral-text': tone === 'neutral',
        'bg-tone-primary-bg text-tone-primary-text': tone === 'primary',
        'bg-tone-blue-bg text-tone-blue-text': tone === 'blue',
        'bg-tone-indigo-bg text-tone-indigo-text': tone === 'indigo',
        'bg-tone-purple-bg text-tone-purple-text': tone === 'purple',
        'bg-tone-pink-bg text-tone-pink-text': tone === 'pink',
        'bg-tone-orange-bg text-tone-orange-text': tone === 'orange',
        'bg-tone-yellow-bg text-tone-yellow-text': tone === 'yellow',
        'bg-tone-lime-bg text-tone-lime-text': tone === 'lime',
        'bg-tone-teal-bg text-tone-teal-text': tone === 'teal',
        'bg-tone-brown-bg text-tone-brown-text': tone === 'brown'
      }
    ]"
  >
    <slot />
  </span>
</template>

<script>
/* default 는 어두운 면, 그다음 넷은 상태(의미가 정해진 색), 나머지는 분류용 색이다 */
const TONES = [
  'default',
  'success',
  'danger',
  'warning',
  'info',
  'neutral',
  'primary',
  'blue',
  'indigo',
  'purple',
  'pink',
  'orange',
  'yellow',
  'lime',
  'teal',
  'brown'
]
</script>

<script setup>
defineProps({
  tone: {
    type: String,
    default: 'default',
    validator: (v) => TONES.includes(v)
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v)
  }
})
</script>
