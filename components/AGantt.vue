<template>
  <div class="flex flex-col" role="group" :aria-label="ariaLabel || undefined">
    <!-- 범례. 막대 색과 기호가 무엇을 뜻하는지 화면에 적어 색만으로 의미를 전하지 않게 한다 -->
    <div v-if="legend" class="flex flex-wrap items-center justify-end gap-4 pb-3 text-sm text-text-secondary" aria-hidden="true">
      <span class="flex items-center gap-1.5"><span class="w-3 h-2 rounded-full bg-timeline-elapsed" />지난 기간</span>
      <span class="flex items-center gap-1.5"><span class="w-3 h-2 rounded-full bg-timeline-remaining" />남은 기간</span>
      <span v-if="hasMilestones" class="flex items-center gap-1.5"
        ><span class="size-2.5 rotate-45 bg-timeline-milestone" />{{ milestoneLabel }}</span
      >
      <span v-if="todayInRange" class="flex items-center gap-1.5"><span class="w-0.5 h-3 bg-timeline-today" />오늘</span>
    </div>

    <!-- 행마다 이름, 막대, 보조 칸을 같은 폭으로 둬 세로 줄이 맞게 한다 -->
    <div class="flex gap-6" aria-hidden="true">
      <span class="w-64 shrink-0" />
      <div class="relative flex-1 h-7">
        <span
          v-for="t in ticks"
          :key="t.at"
          class="absolute inset-y-0 pl-2 border-l border-border-subtle text-sm text-text-secondary tabular-nums whitespace-nowrap"
          :style="{ left: `${t.pos}%` }"
          >{{ t.label }}</span
        >
      </div>
      <span v-if="slots.aside" class="w-32 shrink-0" />
    </div>

    <ul class="m-0 p-0 list-none">
      <li v-for="item in items" :key="item.id ?? item.label" class="flex gap-6 border-t border-border-subtle">
        <div class="flex flex-col justify-center gap-0.5 w-64 shrink-0 min-w-0 py-3">
          <slot name="label" :item="item">
            <span class="text-base font-medium text-text-primary truncate">{{ item.label }}</span>
            <span v-if="item.description" class="text-sm text-text-secondary truncate">{{ item.description }}</span>
          </slot>
          <span class="sr-only">{{ describe(item) }}</span>
        </div>

        <div class="relative flex-1 min-h-row-spacious" aria-hidden="true">
          <span v-for="t in ticks" :key="t.at" class="absolute inset-y-0 w-px bg-border-default" :style="{ left: `${t.pos}%` }" />
          <div
            class="absolute top-1/2 -translate-y-1/2 h-3 rounded-full overflow-hidden bg-timeline-remaining"
            :style="{ left: `${pos(toTime(item.start))}%`, width: `${pos(toTime(item.end)) - pos(toTime(item.start))}%` }"
          >
            <div class="h-full" :class="FILL[item.tone] ?? FILL.default" :style="{ width: `${elapsed(item)}%` }" />
          </div>
          <span
            v-for="m in item.milestones ?? []"
            :key="m.date + m.label"
            class="absolute top-1/2 z-10 size-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-bg-surface bg-timeline-milestone"
            :style="{ left: `${pos(toTime(m.date))}%` }"
            :title="`${m.label} ${formatDate(toTime(m.date))}`"
          />
          <span
            v-if="todayInRange"
            class="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-timeline-today"
            :style="{ left: `${pos(todayTime)}%` }"
          />
        </div>

        <div v-if="slots.aside" class="flex items-center justify-end w-32 shrink-0 py-3">
          <slot name="aside" :item="item" />
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
/**
 * 여러 항목의 수행 기간을 같은 시간 축에 막대로 놓아 비교하는 차트.
 * 과제의 연차, 사업 기간, 평가 시점처럼 "언제부터 언제까지, 지금 어디쯤인가"를 보여 준다.
 */
import { computed, useSlots } from 'vue'

const props = defineProps({
  /* 막대 목록. { id, label, description, start, end, tone, milestones: [{ date, label }] }. 날짜는 'YYYY-MM-DD' 또는 Date */
  items: { type: Array, default: () => [] },
  /* 축의 시작. 비우면 가장 이른 start 가 속한 해의 1월 1일 */
  from: { type: [String, Date], default: null },
  /* 축의 끝. 비우면 가장 늦은 end 가 속한 해의 다음 해 1월 1일 */
  to: { type: [String, Date], default: null },
  /* 오늘 선의 위치. 비우면 실제 오늘. 축 밖이면 그리지 않는다 */
  today: { type: [String, Date], default: null },
  /* 눈금 단위. auto 는 기간이 2년 이상이면 year, 아니면 month */
  unit: { type: String, default: 'auto', validator: (v) => ['auto', 'year', 'month'].includes(v) },
  /* 막대 위 범례를 보일지 */
  legend: { type: Boolean, default: true },
  /* 범례에서 시점 표시(마름모)를 부르는 이름 */
  milestoneLabel: { type: String, default: '평가' },
  ariaLabel: { type: String, default: '' }
})

const slots = useSlots()

// 지난 기간 막대 색. 일정이 늦어진 항목만 상태 색으로 바꿔 눈에 띄게 한다
const FILL = {
  default: 'bg-timeline-elapsed',
  warning: 'bg-status-warning-solid',
  danger: 'bg-status-danger-solid'
}

const toTime = (v) => {
  if (v instanceof Date) return v.getTime()
  // 'YYYY-MM-DD' 를 그대로 Date 에 넘기면 UTC 로 읽혀 하루가 밀릴 수 있어 직접 나눈다
  const [y, m = 1, d = 1] = String(v).split('-').map(Number)
  return new Date(y, m - 1, d).getTime()
}

const range = computed(() => {
  const starts = props.items.map((i) => toTime(i.start))
  const ends = props.items.map((i) => toTime(i.end))
  const now = Date.now()
  const min = props.from ? toTime(props.from) : new Date(new Date(starts.length ? Math.min(...starts) : now).getFullYear(), 0, 1).getTime()
  const max = props.to ? toTime(props.to) : new Date(new Date(ends.length ? Math.max(...ends) : now).getFullYear() + 1, 0, 1).getTime()
  return { min, max: Math.max(max, min + 1) }
})

const pos = (t) => Math.min(100, Math.max(0, ((t - range.value.min) / (range.value.max - range.value.min)) * 100))

const todayTime = computed(() => (props.today ? toTime(props.today) : Date.now()))
const todayInRange = computed(() => todayTime.value >= range.value.min && todayTime.value <= range.value.max)
const hasMilestones = computed(() => props.items.some((i) => i.milestones?.length))

const elapsed = (item) => {
  const s = toTime(item.start)
  const e = toTime(item.end)
  if (e <= s) return 0
  return Math.min(100, Math.max(0, ((todayTime.value - s) / (e - s)) * 100))
}

const ticks = computed(() => {
  const { min, max } = range.value
  const unit = props.unit === 'auto' ? (max - min >= 2 * 365 * 864e5 ? 'year' : 'month') : props.unit
  const out = []
  const d = new Date(min)
  const cur = unit === 'year' ? new Date(d.getFullYear(), 0, 1) : new Date(d.getFullYear(), d.getMonth(), 1)
  if (cur.getTime() < min) unit === 'year' ? cur.setFullYear(cur.getFullYear() + 1) : cur.setMonth(cur.getMonth() + 1)
  while (cur.getTime() < max) {
    const at = cur.getTime()
    out.push({ at, pos: pos(at), label: unit === 'year' ? `${cur.getFullYear()}` : `${cur.getMonth() + 1}월` })
    unit === 'year' ? cur.setFullYear(cur.getFullYear() + 1) : cur.setMonth(cur.getMonth() + 1)
  }
  return out
})

const formatDate = (t) => {
  const d = new Date(t)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
}

// 막대는 화면 읽기 프로그램에 보이지 않으므로 같은 내용을 문장으로 붙인다
const describe = (item) => {
  const parts = [`기간 ${formatDate(toTime(item.start))}부터 ${formatDate(toTime(item.end))}까지`, `${Math.round(elapsed(item))}% 지남`]
  for (const m of item.milestones ?? []) parts.push(`${m.label} ${formatDate(toTime(m.date))}`)
  return parts.join(', ')
}
</script>
