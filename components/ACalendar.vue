<template>
  <div
    class="bg-bg-surface border border-border-default rounded-lg pt-3 px-3 pb-4 flex flex-col items-center gap-3 shadow-elevation-2 font-sans box-border"
    :style="{ width }"
  >
    <div class="flex items-center justify-between w-full">
      <button
        type="button"
        :aria-label="prevLabel"
        :disabled="!canPrev"
        class="w-7 h-7 rounded-sm border border-border-default bg-bg-surface inline-flex items-center justify-center text-icon-default cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:text-icon-disabled disabled:cursor-not-allowed disabled:hover:bg-bg-surface"
        @click="prevMonth"
      >
        <ChevronLeft aria-hidden="true" :size="16" :stroke-width="1.5" />
      </button>
      <span class="text-base font-semibold text-text-primary" aria-live="polite">{{ label }}</span>
      <button
        type="button"
        :aria-label="nextLabel"
        :disabled="!canNext"
        class="w-7 h-7 rounded-sm border border-border-default bg-bg-surface inline-flex items-center justify-center text-icon-default cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:text-icon-disabled disabled:cursor-not-allowed disabled:hover:bg-bg-surface"
        @click="nextMonth"
      >
        <ChevronRight aria-hidden="true" :size="16" :stroke-width="1.5" />
      </button>
    </div>

    <div ref="grid" class="grid grid-cols-7 w-full" @mouseleave="hovered = null" @focusout="onGridFocusout" @keydown="onGridKeydown">
      <span v-for="wd in weekdays" :key="wd" class="text-xs text-text-tertiary text-center pb-1">{{ wd }}</span>
      <!-- 범위 띠가 칸 사이에서 끊기지 않도록 가로 간격을 두지 않는다 -->
      <div v-for="(date, i) in cells" :key="i" class="h-9 flex items-center justify-center" :class="barClass(date)">
        <button
          v-if="date"
          type="button"
          :data-day="dayValue(date)"
          :tabindex="dayValue(date) === tabStop ? 0 : -1"
          :disabled="isDisabled(date)"
          :aria-label="fullFormat.format(date)"
          :aria-pressed="isEdge(date)"
          :aria-current="isToday(date) ? 'date' : undefined"
          class="relative aspect-square w-full max-w-9 p-0 rounded-full text-xs border-none flex items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
          :class="
            isDisabled(date)
              ? 'bg-transparent text-text-disabled cursor-not-allowed'
              : isEdge(date)
                ? 'bg-action-primary text-text-inverse font-semibold cursor-pointer'
                : isToday(date)
                  ? 'bg-transparent text-action-primary font-bold cursor-pointer hover:bg-bg-surface-hover'
                  : 'bg-transparent text-text-primary cursor-pointer hover:bg-bg-surface-hover'
          "
          @click="selectDate(date)"
          @mouseenter="hovered = date"
          @focus="onDateFocus(date)"
        >
          {{ date.getDate() }}
          <!-- 오늘 표시 — 선택된 날짜(채워진 원) 위에서도 보이도록 점은 글자색을 따른다 -->
          <span
            v-if="isToday(date)"
            aria-hidden="true"
            class="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-current"
          ></span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { ChevronLeft, ChevronRight } from '@lucide/vue'

const props = defineProps({
  /* 단일 선택 */
  modelValue: { type: Date, default: null },
  /* 범위 선택 — 켜면 start/end 를 함께 쓴다 */
  range: { type: Boolean, default: false },
  start: { type: Date, default: null },
  end: { type: Date, default: null },
  /* 고를 수 있는 날짜의 하한·상한(그 날짜 포함). 범위 밖 날짜는 비활성으로 그린다 */
  min: { type: Date, default: null },
  max: { type: Date, default: null },
  /* CSS 너비 값 */
  width: { type: String, default: '280px' },
  /* 이전·다음 달 버튼의 접근성 이름 */
  prevLabel: { type: String, default: '이전 달' },
  nextLabel: { type: String, default: '다음 달' },
  /* 월·요일 이름과 날짜 읽기에 쓸 BCP 47 언어 코드(예: 'ko', 'en-US'). 비우면 html lang, 그것도 없으면 'ko' 를 쓴다 */
  locale: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue', 'update:start', 'update:end'])

/* 과제 화면은 한국어가 기본이라 prop 과 html lang 이 모두 비어 있으면 'ko' 로 그린다 */
const locale = computed(() => props.locale || (typeof document !== 'undefined' && document.documentElement.lang) || 'ko')

const viewDate = ref(new Date(props.modelValue || props.start || new Date()))
const hovered = ref(null)
const grid = ref(null)
/* 키보드로 마지막에 머문 날짜 — Tab 으로 돌아왔을 때 그 자리로 들어가게 한다 */
const focused = ref(null)

/* 바깥에서 값을 바꾸면(v-model · start · end) 그 날짜가 있는 달로 따라간다 */
function follow(value) {
  if (!value) return
  if (value.getFullYear() !== viewDate.value.getFullYear() || value.getMonth() !== viewDate.value.getMonth())
    viewDate.value = new Date(value)
}
watch(() => props.modelValue, follow)
watch(() => props.start, follow)
watch(() => props.end, follow)

/* 날짜 버튼의 접근성 이름 — 숫자만으로는 어느 달인지 알 수 없어 연·월·일을 모두 읽게 한다 */
const fullFormat = computed(() => new Intl.DateTimeFormat(locale.value, { dateStyle: 'long' }))

const label = computed(() => new Intl.DateTimeFormat(locale.value, { year: 'numeric', month: 'long' }).format(viewDate.value))
const weekdays = computed(() => {
  const fmt = new Intl.DateTimeFormat(locale.value, { weekday: 'short' })
  /* 2024-09-01 은 일요일 — 요일 이름만 뽑기 위한 기준일 */
  return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2024, 8, 1 + i)))
})

const cells = computed(() => {
  const year = viewDate.value.getFullYear()
  const month = viewDate.value.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const result = []
  for (let i = 0; i < firstDay; i++) result.push(null)
  for (let d = 1; d <= daysInMonth; d++) result.push(new Date(year, month, d))
  return result
})

/* 프리셋은 시:분이 붙은 Date 를 넣으므로, 비교는 날짜 단위로 맞춘다 */
function dayValue(d) {
  return d ? new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() : null
}

/* 시작만 고른 상태에선 마우스가 얹히거나 포커스된 날짜를 임시 종료로 삼아 범위를 미리 보여준다 */
const previewEnd = computed(() => {
  if (props.end) return props.end
  if (!props.start || !hovered.value) return null
  return dayValue(hovered.value) >= dayValue(props.start) ? hovered.value : null
})

/* 띄워 둔 채 자정을 넘겨도 맞도록 "오늘"은 부를 때마다 계산한다 */
function isToday(date) {
  return date && date.toDateString() === new Date().toDateString()
}
function isDisabled(date) {
  const v = dayValue(date)
  return (props.min != null && v < dayValue(props.min)) || (props.max != null && v > dayValue(props.max))
}
function isEdge(date) {
  if (!props.range) return date && props.modelValue && dayValue(date) === dayValue(props.modelValue)
  const v = dayValue(date)
  return v === dayValue(props.start) || v === dayValue(previewEnd.value)
}
function barClass(date) {
  if (!props.range || !date) return ''
  const s = dayValue(props.start)
  const e = dayValue(previewEnd.value)
  const v = dayValue(date)
  if (!s || !e || s === e) return ''
  if (v > s && v < e) return 'bg-bg-surface-selected'
  if (v === s) return 'bg-bg-surface-selected rounded-l-full'
  if (v === e) return 'bg-bg-surface-selected rounded-r-full'
  return ''
}

/* Tab 으로는 격자에 한 번만 멈춘다 — 마지막에 머문 날짜, 선택된 날짜, 오늘, 1일 순으로 이 달에 있고 고를 수 있는 첫 후보 */
const tabStop = computed(() => {
  const days = cells.value.filter((d) => d && !isDisabled(d)).map(dayValue)
  const selected = props.range ? props.start : props.modelValue
  const candidates = [focused.value, selected, new Date()].map(dayValue)
  return candidates.find((v) => v != null && days.includes(v)) ?? days[0] ?? null
})

function onDateFocus(date) {
  focused.value = date
  hovered.value = date
}
function onGridFocusout(e) {
  if (!grid.value?.contains(e.relatedTarget)) hovered.value = null
}

/* 같은 날짜로 달만 옮긴다. 그 달에 없는 날짜(31일 등)면 말일로 맞춘다 */
function shiftMonth(from, dir) {
  const last = new Date(from.getFullYear(), from.getMonth() + dir + 1, 0).getDate()
  return new Date(from.getFullYear(), from.getMonth() + dir, Math.min(from.getDate(), last))
}

/* 좌우 ±1일, 위아래 ±7일, Home/End 는 그 주의 처음/끝, PageUp/PageDown 은 이전/다음 달. 달 경계를 넘으면 표시 달도 넘긴다 */
function onGridKeydown(e) {
  const stamp = e.target?.dataset?.day
  if (!stamp) return
  const from = new Date(Number(stamp))
  let target
  const byDays = (delta) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + delta)
  if (e.key === 'ArrowLeft') target = byDays(-1)
  else if (e.key === 'ArrowRight') target = byDays(1)
  else if (e.key === 'ArrowUp') target = byDays(-7)
  else if (e.key === 'ArrowDown') target = byDays(7)
  else if (e.key === 'Home') target = byDays(-from.getDay())
  else if (e.key === 'End') target = byDays(6 - from.getDay())
  else if (e.key === 'PageUp') target = shiftMonth(from, -1)
  else if (e.key === 'PageDown') target = shiftMonth(from, 1)
  else return
  e.preventDefault()
  /* 범위 밖으로 나가면 그 방향의 가장 가까운 선택 가능한 날짜(min 또는 max)에서 멈춘다 */
  if (props.min != null && dayValue(target) < dayValue(props.min)) target = new Date(dayValue(props.min))
  if (props.max != null && dayValue(target) > dayValue(props.max)) target = new Date(dayValue(props.max))
  if (dayValue(target) === dayValue(from)) return
  if (target.getMonth() !== viewDate.value.getMonth() || target.getFullYear() !== viewDate.value.getFullYear())
    viewDate.value = new Date(target.getFullYear(), target.getMonth(), 1)
  focused.value = target
  nextTick(() => grid.value?.querySelector(`[data-day="${dayValue(target)}"]`)?.focus())
}

function selectDate(date) {
  if (!date || isDisabled(date)) return
  if (!props.range) {
    emit('update:modelValue', date)
    return
  }
  /* 범위가 완성돼 있거나 아직 시작이 없으면 새 범위를 연다 */
  if (!props.start || props.end) {
    emit('update:start', date)
    emit('update:end', null)
  } else if (dayValue(date) < dayValue(props.start)) {
    emit('update:start', date)
  } else {
    emit('update:end', date)
  }
}

/* min·max 가 있으면 고를 날짜가 하나도 없는 달로는 넘어가지 않는다 */
const canPrev = computed(
  () => props.min == null || dayValue(new Date(viewDate.value.getFullYear(), viewDate.value.getMonth(), 0)) >= dayValue(props.min)
)
const canNext = computed(
  () => props.max == null || dayValue(new Date(viewDate.value.getFullYear(), viewDate.value.getMonth() + 1, 1)) <= dayValue(props.max)
)

function prevMonth() {
  viewDate.value = new Date(viewDate.value.getFullYear(), viewDate.value.getMonth() - 1, 1)
}
function nextMonth() {
  viewDate.value = new Date(viewDate.value.getFullYear(), viewDate.value.getMonth() + 1, 1)
}
</script>
