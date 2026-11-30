<template>
  <!-- Figma 파일로 가는 큰 카드. 위는 로고 미리보기, 아래는 파일 이름과 열기 버튼. 카드 어디를 눌러도 새 탭으로 열린다 -->
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="figma-link not-prose group my-8 flex flex-col overflow-hidden rounded-2xl border bg-bg-surface no-underline transition-[border-color,box-shadow] duration-(--duration-base) ease-standard hover:shadow-elevation-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
  >
    <div class="figma-link-preview relative flex h-[240px] items-center justify-center">
      <!-- 로고 조각의 경계(19 단위 칸)를 따라 그은 점선 작도선 -->
      <svg
        class="absolute inset-0 h-full w-full text-border-default"
        viewBox="0 0 100 240"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 72H100M0 104H100M0 136H100M0 168H100" stroke="currentColor" stroke-dasharray="4 4" vector-effect="non-scaling-stroke" />
      </svg>
      <span
        v-for="x in ['-32px', '0px', '32px']"
        :key="x"
        aria-hidden="true"
        class="absolute top-0 bottom-0 border-l border-dashed border-border-default"
        :style="{ left: `calc(50% + ${x})` }"
      />
      <svg
        class="relative h-24 w-auto transition-transform duration-(--duration-slow) ease-standard group-hover:scale-105"
        viewBox="0 0 38 57"
        aria-hidden="true"
      >
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe" />
        <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83" />
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262" />
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e" />
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff" />
      </svg>
    </div>
    <div class="figma-link-footer flex flex-wrap items-center justify-between gap-4 border-t px-6 py-5">
      <div class="flex flex-col gap-0.5">
        <span class="text-md font-semibold text-text-primary">{{ title }}</span>
        <span class="text-sm text-text-tertiary">figma.com</span>
      </div>
      <span
        class="inline-flex items-center gap-1.5 h-control-lg px-4 rounded-md bg-action-primary text-base font-medium text-text-inverse transition-colors duration-(--duration-fast) ease-standard group-hover:bg-action-primary-hover"
      >
        Figma에서 열기
        <ArrowUpRight aria-hidden="true" :size="16" :stroke-width="2" />
      </span>
    </div>
    <span class="sr-only">(새 탭에서 열림)</span>
  </a>
</template>

<script setup>
import { ArrowUpRight } from '@lucide/vue'

defineProps({
  href: { type: String, required: true },
  title: { type: String, default: 'RND Design System' }
})
</script>

<style scoped>
/* 테두리와 구분선은 홈 화면 카드와 같은 옅은 색을 쓴다 */
/* 문서 본문의 링크 스타일(밑줄, 링크 색)이 카드 글자에 붙지 않게 한다 */
.figma-link,
.figma-link * {
  text-decoration: none !important;
}
.figma-link,
.figma-link-footer {
  border-color: color-mix(in srgb, var(--color-border-default) 50%, var(--color-bg-surface));
}
.figma-link:hover {
  border-color: var(--color-border-default);
}
.figma-link-preview {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--color-primary-50) 70%, var(--color-bg-surface)) 0%,
    var(--color-bg-surface) 100%
  );
}
/* 다크 테마는 홈 화면 인트로와 같은 짙은 남색 그라데이션을 쓴다 */
:root[data-theme='dark'] .figma-link-preview {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--color-primary-700) 45%, var(--color-bg-surface)) 0%,
    var(--color-bg-surface) 100%
  );
}
</style>
