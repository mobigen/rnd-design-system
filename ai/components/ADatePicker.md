<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ADatePicker

Date Picker는 입력칸을 누르면 달력이 열리고, 달력에서 고른 날짜가 입력칸에 표시되는 선택 요소입니다. 주로 조회 기간 설정, 등록일이나 마감일 입력처럼 날짜를 받아야 하는 양식에 사용됩니다. `range`를 켜면 시작일과 종료일을 차례로 눌러 기간을 고를 수 있습니다.

- 분류: 값 입력
- 관련: [ACalendar](ACalendar.md), [AInput](AInput.md), [ASegmentedControl](ASegmentedControl.md)

## 쓰는 경우

- 등록일, 마감일처럼 폼에서 날짜 하나를 받는 경우
- 조회 기간처럼 시작일과 종료일을 함께 받는 경우(`range`)

## 쓰지 않는 경우

- 달력을 화면에 펼쳐 둔 채 고르는 경우 → ACalendar
- 오늘, 최근 7일처럼 정해진 기간만 고르는 경우 → ASegmentedControl
- 날짜가 아닌 연도나 월만 받는 경우 → ASelect

## 규칙

- 값은 `Date` 객체다. 문자열(`'2026-11-27'`)을 넘기지 않는다. 서버 값은 받은 뒤 `Date` 로 바꾸고, 초기값이 없으면 `null` 이다.
- 기간은 `v-model:start` 와 `v-model:end` 로 받는다. `range` 일 때 `v-model` 은 쓰지 않는다.
- 고른 날짜는 그날 0시(브라우저 시간대)다. 서버로 보낼 때 `toISOString()` 을 쓰면 날짜가 하루 당겨질 수 있으므로 연, 월, 일로 직접 문자열을 만든다.
- `format` 은 화면 표시만 바꾼다. 전달되는 값은 그대로 `Date` 다.
- `min`, `max` 도 `Date` 로 넘긴다. 범위 밖 날짜는 고를 수 없다.
- `label` 을 준다. 툴바처럼 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다. `AFormField` 로 감싸지 않는다.
- 같은 폼의 다른 입력과 `size` 를 맞춘다. 기본값은 `xl` 이다.

## 타입

```ts
interface ADatePickerProps {
  /** 하나의 날짜 */
  modelValue?: Date | null
  /** 켜면 시작일과 종료일을 고른다 (v-model:start, v-model:end) */
  range?: boolean
  start?: Date | null
  end?: Date | null
  min?: Date | null
  max?: Date | null
  label?: string
  ariaLabel?: string
  id?: string
  placeholder?: string
  disabled?: boolean
  error?: string
  hint?: string
  required?: boolean
  /** 참이면 값이 있을 때 지우기 버튼을 보인다 */
  clearable?: boolean
  clearLabel?: string
  /** 날짜를 글자로 바꾸는 함수. 기본은 2026-11-27 형식 */
  format?: (date: Date) => string | null
  /** 달력의 월·요일 이름에 쓸 언어 코드. ACalendar 의 locale 로 그대로 넘긴다 */
  locale?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

interface ADatePickerEmits {
  'update:modelValue': (value: Date | null) => void
  'update:start': (value: Date | null) => void
  'update:end': (value: Date | null) => void
}

interface ADatePickerExposed {
  focus: () => void
  open: () => void
  close: () => void
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ADatePicker } from '@mobigen/rnd-design-system'

const date = ref(null)
const start = ref(null)
const end = ref(null)
</script>

<template>
  <ADatePicker v-model="date" label="등록일" clearable />
  <ADatePicker v-model:start="start" v-model:end="end" range label="수집 기간" />
</template>
```

## 참고

- 기간을 고를 때는 종료일까지 고른 뒤에 `start`와 `end`가 함께 바뀐다. 시작일만 고르고 닫으면 값은 그대로다.
- 기본 표시 형식은 `2026-11-27`이다. 다른 형식이 필요하면 `format`에 날짜를 글자로 바꾸는 함수를 넘긴다.
- 달력의 월·요일 이름은 `locale`, `<html lang>`, `'ko'` 순으로 처음 값이 있는 언어를 따른다.
- 달력이 열리면 선택된 날짜(없으면 오늘)로 포커스가 옮겨 가고, Escape를 누르면 닫히며 입력칸으로 돌아온다.
