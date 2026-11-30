<script setup>
import ATooltip from '../../../../components/ATooltip.vue'
import AButton from '../../../../components/AButton.vue'
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-4">
      <ATooltip v-slot="{ tooltipId }" text="라이브러리에 추가">
        <AButton variant="secondary" :aria-describedby="tooltipId">마우스를 올려 보세요</AButton>
      </ATooltip>
      <ATooltip v-slot="{ tooltipId }" text="Escape 로 숨길 수 있습니다">
        <AButton variant="primary" :aria-describedby="tooltipId">포커스해 보세요</AButton>
      </ATooltip>
      <ATooltip v-slot="{ tooltipId }" text="아래쪽에 뜹니다" placement="bottom">
        <AButton variant="secondary" :aria-describedby="tooltipId">아래쪽</AButton>
      </ATooltip>
      <ATooltip v-slot="{ tooltipId }" text="왼쪽 끝에 맞춥니다" placement="top-start">
        <AButton variant="secondary" :aria-describedby="tooltipId">위 · 왼쪽 끝 맞춤</AButton>
      </ATooltip>
      <ATooltip v-slot="{ tooltipId }" text="0.5초 뒤에 나타납니다" :delay="500">
        <AButton variant="secondary" :aria-describedby="tooltipId">지연 500ms</AButton>
      </ATooltip>
      <ATooltip
        v-slot="{ tooltipId }"
        text="문구가 길면 최대 너비에서 줄바꿈합니다. 설명이 한 줄에 들어가지 않을 때 씁니다."
        max-width="200px"
      >
        <AButton variant="secondary" :aria-describedby="tooltipId">긴 문구</AButton>
      </ATooltip>
    </div>
    <div class="overflow-hidden rounded-md border border-dashed border-border-strong p-3">
      <ATooltip v-slot="{ tooltipId }" text="overflow 가 걸린 영역 밖으로 나옵니다">
        <AButton variant="secondary" :aria-describedby="tooltipId">잘리지 않는 툴팁</AButton>
      </ATooltip>
    </div>
  </div>
</template>
