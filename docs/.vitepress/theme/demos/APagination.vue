<script setup>
import { ref } from 'vue'
import APagination from '../../../../components/APagination.vue'

const page = ref(1)
const perPage = ref(10)

const total = 95
const pageKo = ref(10)
const perPageKo = ref(10)
</script>

<template>
  <div class="flex flex-col gap-8 w-full max-w-xl">
    <div class="flex flex-col gap-2">
      <APagination v-model:page="page" v-model:per-page="perPage" :page-count="10" />
      <span class="text-sm text-text-tertiary">기본 문구, page-count 직접 지정, {{ page }}페이지</span>
    </div>
    <div class="flex flex-col gap-2">
      <APagination
        v-model:page="pageKo"
        v-model:per-page="perPageKo"
        :total="total"
        prev-label="이전"
        next-label="다음"
        per-page-label="페이지당 개수"
        :per-page-text="(n) => `${n}개씩 보기`"
        :page-text="(p, c) => `${c}쪽 중 ${p}쪽`"
      />
      <span class="text-sm text-text-tertiary">
        total={{ total }} 로 페이지 수 계산, 한국어 문구, {{ pageKo }}페이지, 페이지당 {{ perPageKo }}건 (개수를 늘리면 마지막 페이지로
        이동)
      </span>
    </div>
  </div>
</template>
