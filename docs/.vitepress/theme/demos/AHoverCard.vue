<script setup>
import AHoverCard from '../../../../components/AHoverCard.vue'
import AButton from '../../../../components/AButton.vue'
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <AHoverCard title="@rnd" description="Vue 3 컴포넌트와 디자인 토큰을 제공하는 디자인 시스템입니다." meta="2024년 1월부터 운영">
      <template #trigger>
        <AButton variant="secondary">@rnd</AButton>
      </template>
    </AHoverCard>
    <AHoverCard title="김오로라" description="아바타 슬롯에 머리글자를 넣고, 0.3초 뒤에 나타납니다." width="340px" :open-delay="300">
      <template #trigger>
        <AButton variant="secondary">아바타 슬롯</AButton>
      </template>
      <template #avatar>
        <div
          class="flex items-center justify-center w-10 h-10 rounded-full bg-action-primary text-text-inverse text-sm font-semibold shrink-0"
        >
          김
        </div>
      </template>
    </AHoverCard>
    <AHoverCard width="240px" placement="top-start" :close-delay="300">
      <template #trigger="{ open }">
        <AButton variant="secondary">위쪽 · 내용 전체 대체 {{ open ? '(열림)' : '' }}</AButton>
      </template>
      <div class="flex flex-col gap-1">
        <div class="text-sm font-semibold text-text-primary">분기 보고서.pdf</div>
        <div class="text-xs text-text-tertiary">2.4MB · 어제 수정</div>
      </div>
    </AHoverCard>
    <span class="text-sm text-text-tertiary">버튼에 마우스를 올리거나 포커스를 주세요</span>
  </div>
</template>
