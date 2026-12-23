<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AAccordion

Accordion은 제목 목록을 먼저 보여 주고, 사용자가 누른 항목의 내용만 펼쳐 보여 주는 접이식 목록입니다.

- 분류: 데이터 보여 주기
- 관련: [ALineTabs](ALineTabs.md), [ACard](ACard.md), [ATreeView](ATreeView.md)

## 쓰는 경우

- FAQ처럼 제목을 먼저 보여 주고 내용은 필요할 때만 펼치는 경우
- 긴 설정이나 안내를 그룹으로 나눠 접어 두는 경우

## 쓰지 않는 경우

- 한 대상의 여러 정보를 나눠 보는 경우(개요, 분석, 이력) → ALineTabs
- 늘 펼쳐 보여야 하는 내용 → ACard
- 계층이 있는 항목을 탐색하는 경우 → ATreeView
- 순서대로 입력하는 단계 → AStepper

## 규칙

- `items` 는 `{ title, content }` 배열이다. 내용이 글자가 아니면(목록, 표, 입력) `content` 슬롯 `#content="{ item, index }"` 로 그린다.
- 열린 상태는 항목 인덱스다. `multiple` 이 아니면 `v-model` 은 숫자이고 모두 닫힘은 `-1` 이다. `multiple` 이면 숫자 배열이고 모두 닫힘은 `[]` 이다.
- FAQ 는 `marker="Q"` 를 준다. 제목 앞에 주 색 Q 가 붙고 내용이 제목 글자 시작에 맞춰진다. 그 밖의 목록에는 주지 않는다.
- 열린 상태를 읽거나 바꿀 일이 없으면 `v-model` 없이 `defaultOpen` 으로 처음 열 항목만 정한다.
- 열린 상태를 인덱스로 기억하므로 검색이나 필터로 `items` 를 바꾸면 다른 항목이 열린다. `items` 를 바꿀 때 `v-model` 값을 함께 초기화한다.

## 타입

```ts
interface AAccordionProps {
  items: RndAccordionItem[]
  /** 여러 항목을 동시에 열 수 있게 한다 */
  multiple?: boolean
  /** 열린 항목 인덱스 — multiple 이면 배열, 아니면 숫자(-1 은 모두 닫힘). 넘기지 않으면 내부 상태로 동작한다 */
  modelValue?: number | number[]
  /** v-model 없이 쓸 때 처음에 열어 둘 인덱스(숫자 또는 배열) */
  defaultOpen?: number | number[]
  /** 제목 앞에 주 색으로 붙일 짧은 표시(예: FAQ 의 'Q'). 화면 낭독기는 읽지 않는다 */
  marker?: string
}

interface AAccordionEmits {
  'update:modelValue': (value: number | number[]) => void
}

interface AAccordionSlots {
  title?: (props: { item: RndAccordionItem; index: number; open: boolean }) => any
  content?: (props: { item: RndAccordionItem; index: number }) => any
}

/** Accordion 항목 */
interface RndAccordionItem {
  title: string
  content?: string
}
```

## 예시

```vue
<script setup>
import { AAccordion } from '@mobigen/rnd-design-system'

const items = [
  { title: 'Is it accessible?', content: 'Yes. It adheres to the WAI-ARIA design pattern.' },
  { title: 'Is it styled?', content: 'Yes. It comes with default styles.' }
]
</script>

<template>
  <AAccordion :items="items" />
</template>
```

## 참고

- 열린 항목은 제목과 화살표가 주 색으로 바뀌고 내용은 옅은 주 색 면(`bg-bg-surface-selected`)에 놓인다.
- `marker` 는 `aria-hidden` 이라 화면 낭독기는 제목만 읽는다.
- `title` 슬롯 내용은 헤더 `<button>` 안에 들어간다. 슬롯에 버튼·링크 같은 대화형 요소를 넣으면 안 된다.
