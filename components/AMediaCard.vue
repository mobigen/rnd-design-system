<template>
  <article
    class="relative flex flex-col overflow-hidden rounded-xl border border-border-default bg-bg-surface font-sans"
    :class="href ? 'transition-shadow hover:shadow-elevation-2' : ''"
    :style="{ width }"
  >
    <div class="relative aspect-video overflow-hidden" :class="src ? 'bg-bg-surface-hover' : ['bg-linear-to-br', coverClass]">
      <slot name="media">
        <img v-if="src" :src="src" :alt="alt" loading="lazy" class="block w-full h-full object-cover" />
      </slot>
      <!-- 카드 전체를 덮는 제목 링크보다 위에 두어야 눌린다(z-10) -->
      <button
        v-if="bookmarkable"
        type="button"
        class="absolute top-3 right-3 z-10 grid place-items-center size-10 rounded-full border-none bg-bg-surface text-text-primary shadow-elevation-1 cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        :aria-pressed="bookmarked"
        :aria-label="bookmarkLabel"
        @click="emit('update:bookmarked', !bookmarked)"
      >
        <Bookmark :size="20" :stroke-width="2" :fill="bookmarked ? 'currentColor' : 'none'" aria-hidden="true" />
      </button>
    </div>
    <div class="flex flex-col flex-1 gap-2 p-5">
      <p v-if="meta" class="m-0 text-sm text-text-tertiary">{{ meta }}</p>
      <h3 class="m-0 text-lg font-semibold text-text-primary line-clamp-2">
        <!-- 링크의 ::after 가 카드 전체를 덮어 어디를 눌러도 이동한다. 포커스 표시도 카드 테두리를 따라 그린다 -->
        <a
          v-if="href"
          :href="href"
          class="text-inherit no-underline after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-focus-ring"
          >{{ title }}</a
        >
        <template v-else>{{ title }}</template>
      </h3>
      <p v-if="description" class="m-0 text-sm text-text-secondary line-clamp-2">{{ description }}</p>
      <div v-if="$slots.footer" class="relative z-10 flex items-center gap-2 mt-auto pt-2">
        <slot name="footer" />
      </div>
    </div>
  </article>
</template>

<script setup>
/**
 * 위쪽에 이미지(또는 색 면)를 두고 아래에 분류, 제목, 요약을 쓰는 카드.
 * 자료실, 성과물, 공지처럼 같은 형식의 글을 격자로 훑어보게 할 때 쓴다.
 */
import { computed } from 'vue'
import { Bookmark } from '@lucide/vue'

const props = defineProps({
  title: { type: String, required: true },
  /* 제목 위의 작은 글자. 분류와 읽는 시간, 날짜처럼 짧게 쓴다 */
  meta: { type: String, default: '' },
  /* 제목 아래 요약. 두 줄을 넘으면 말줄임한다 */
  description: { type: String, default: '' },
  /* 주면 카드 전체가 이 주소로 가는 링크가 된다 */
  href: { type: String, default: '' },
  /* 위쪽 이미지 주소. 없으면 cover 색 면을 그린다 */
  src: { type: String, default: '' },
  /* 이미지의 대체 텍스트. 장식용 이미지면 비워 둔다 */
  alt: { type: String, default: '' },
  /* 이미지가 없을 때 위쪽 면의 색 */
  cover: {
    type: String,
    default: 'blue',
    validator: (v) => ['blue', 'purple', 'warm', 'green', 'neutral'].includes(v)
  },
  /* 오른쪽 위 저장 버튼을 보인다 */
  bookmarkable: { type: Boolean, default: false },
  /* 저장 여부. v-model:bookmarked 로 쓴다 */
  bookmarked: { type: Boolean, default: false },
  /* 저장 버튼의 접근성 이름 */
  bookmarkLabel: { type: String, default: '저장' },
  /* CSS 너비 값. 기본은 부모 폭(격자 칸)을 채운다 */
  width: { type: String, default: '100%' }
})

const emit = defineEmits(['update:bookmarked'])

/* 표지 색 토큰(color-cover-*)의 시작색과 끝색을 이어 그라데이션 면을 만든다. 다크 테마에서도 토큰이 함께 바뀐다 */
const COVER = {
  blue: 'from-cover-blue-from to-cover-blue-to',
  purple: 'from-cover-purple-from to-cover-purple-to',
  warm: 'from-cover-warm-from to-cover-warm-to',
  green: 'from-cover-green-from to-cover-green-to',
  neutral: 'from-cover-neutral-from to-cover-neutral-to'
}
const coverClass = computed(() => COVER[props.cover] || COVER.blue)
</script>
