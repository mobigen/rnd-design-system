<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ACalendar

Calendar는 월 단위 달력에서 날짜를 고르는 요소입니다.

- 분류: 값 입력
- 관련: [ADatePicker](ADatePicker.md)

## 쓰는 경우

- 일정, 예약 화면처럼 달력을 화면에 펼쳐 둔 채 날짜를 고르는 경우
- 펼쳐 둔 달력에서 기간을 고르는 경우(`range`)

## 쓰지 않는 경우

- 폼 안에서 날짜 하나나 기간을 입력받는 경우 → ADatePicker
- 날짜마다 일정이나 건수를 표시하는 달력 → 시스템에 없다. rules.md 의 "시스템에 없는 것" 절차를 따른다

## 규칙

- 단일 선택은 `v-model` 에 `Date` 또는 `null` 을 연결한다. `'2024-01-01'` 같은 문자열을 넣지 않는다.
- 기간은 `range` 를 켜고 `v-model:start`, `v-model:end` 를 쓴다. 이때 `v-model` 은 쓰지 않는다.
- 기간을 고르는 중에는 `end` 가 `null` 이다. 조회는 `start` 와 `end` 가 모두 있을 때 실행한다.
- 받은 `Date` 는 현지 시각 자정이다. `toISOString()` 은 UTC 로 바꾸므로 한국 시간에서는 전날이 된다. 서버에 보낼 때는 연, 월, 일로 `YYYY-MM-DD` 를 직접 만든다.
- 고를 수 없는 날짜는 `min`, `max` 로 막는다. 고른 뒤에 검사해서 되돌리지 않는다.
- 한국어 화면이면 `locale` 을 주지 않는다. 다른 언어로 보여야 할 때만 `locale` 에 언어 코드를 넘긴다.
- 라벨 prop 이 없으므로 무엇을 고르는 달력인지 위에 제목 글자를 둔다.

## 타입

```ts
interface ACalendarProps {
  /** 단일 선택 */
  modelValue?: Date | null
  /** 범위 선택 — 켜면 start/end 를 함께 쓴다 */
  range?: boolean
  start?: Date | null
  end?: Date | null
  /** 고를 수 있는 날짜의 하한·상한(그 날짜 포함). 범위 밖 날짜는 비활성으로 그린다 */
  min?: Date | null
  max?: Date | null
  /** CSS 너비 값 */
  width?: string
  /** 이전·다음 달 버튼의 접근성 이름 */
  prevLabel?: string
  nextLabel?: string
  /** 월·요일 이름과 날짜 읽기에 쓸 BCP 47 언어 코드(예: 'ko', 'en-US'). 비우면 html lang, 그것도 없으면 'ko' 를 쓴다 */
  locale?: string
}

interface ACalendarEmits {
  'update:modelValue': (value: Date | null) => void
  'update:start': (value: Date | null) => void
  'update:end': (value: Date | null) => void
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ACalendar } from '@mobigen/rnd-design-system'

const date = ref(new Date(2024, 0, 22))
const start = ref(new Date(2024, 0, 15))
const end = ref(new Date(2024, 0, 18))
</script>

<template>
  <!-- 단일 선택 -->
  <ACalendar v-model="date" />

  <!-- 범위 선택 -->
  <ACalendar range v-model:start="start" v-model:end="end" />
</template>
```

## 참고

- 오늘은 주 색 테두리 원과 `aria-current="date"` 로 표시합니다. 오늘을 선택하면 다른 선택 날짜처럼 채운 원으로 보이고 `aria-current` 는 그대로 남습니다.
- 시작이 없거나 범위가 이미 완성된 상태에서 날짜를 누르면 `update:start`(누른 날짜)와 `update:end`(`null`)가 함께 발생합니다.
- 시작만 있는 상태에서 시작보다 이전 날짜를 누르면 `update:start`만 발생합니다.
- 그 외에는 `update:end`가 발생합니다.
- 월·요일 이름은 `locale`, `<html lang>`, `'ko'` 순으로 처음 값이 있는 언어를 따릅니다.
