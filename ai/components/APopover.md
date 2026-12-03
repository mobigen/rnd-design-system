<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# APopover

Popover는 버튼 옆에 작은 창을 띄워 추가 내용을 보여 주는 요소입니다. 주로 날짜 선택, 간단한 설정, 필터 조건 입력처럼 화면을 옮기지 않고 잠깐 처리할 작업에 사용됩니다. 스크롤 영역 안에서 열어도 창이 잘리지 않고, 바깥을 누르거나 Escape 키를 누르면 닫힙니다.

- 분류: 겹쳐 띄우기
- 관련: [ADialog](ADialog.md), [ADropdownMenu](ADropdownMenu.md), [AHoverCard](AHoverCard.md), [ADatePicker](ADatePicker.md)

## 쓰는 경우

- 버튼 옆에 작은 설정, 필터 조건을 띄우는 경우
- 화면을 옮기지 않고 날짜, 색 같은 값을 잠깐 고르는 경우 (`ACalendar` 를 넣는다)
- 표의 열 표시 여부처럼 체크박스 몇 개를 모아 바꾸는 경우

## 쓰지 않는 경우

- 누르면 실행되는 동작 목록 → ADropdownMenu
- 입력 항목이 많거나 확인 버튼으로 끝나는 작업 → ADialog
- 마우스를 올렸을 때 미리 보기 → AHoverCard
- 폼 안에서 날짜 입력 → ADatePicker

## 규칙

- 열림 상태는 `v-model`(boolean)로 들고 있는다. 트리거는 `trigger` 슬롯의 `toggle` 을 클릭에 연결한다.
- 트리거 버튼에 `:aria-expanded="open"` 과 `aria-haspopup="dialog"` 를 붙인다 (`open` 은 `trigger` 슬롯 값).
- `content` 슬롯의 최상위 요소가 패널 모양을 맡는다: `bg-bg-surface border border-border-default rounded-lg shadow-elevation-2 p-4`.
- `panelWidth` 는 숫자(px)다. `content` 의 실제 폭과 같게 맞추어야 화면 가장자리 보정이 맞는다.
- 패널 안에 입력 요소가 있으면 `autoFocus` 를 켠다. 포커스가 패널로 옮겨지고 닫힐 때 트리거로 돌아온다.
- 값을 고르면 바로 닫아야 하면 `content` 슬롯의 `close` 를 호출한다.
- 툴바 오른쪽 끝 버튼에 붙일 때는 `align="end"` 로 패널이 화면 밖으로 나가지 않게 한다.

## 타입

```ts
interface APopoverProps {
  modelValue?: boolean
  panelWidth?: number
  /** 위로 펼치기로 전환하는 기준 — 패널의 대략적인 높이 */
  panelMaxHeight?: number
  /** 펼치는 방향. auto 는 위쪽 공간이 충분하면 위, 아니면 아래 */
  placement?: 'auto' | 'bottom' | 'top'
  /** 패널을 트리거의 어느 쪽 끝에 맞출지 */
  align?: 'start' | 'end'
  /** 열릴 때 패널 안으로 포커스를 옮기고 Tab 을 패널 안에 가두며, 닫힐 때 트리거로 되돌린다 */
  autoFocus?: boolean
}

interface APopoverEmits {
  'update:modelValue': (value: boolean) => void
}

interface APopoverSlots {
  trigger?: (props: { open: boolean; toggle: () => void; close: () => void }) => any
  content?: (props: { close: () => void }) => any
}

interface APopoverExposed {
  updatePosition: () => void
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { APopover, AButton, ACalendar } from '@mobigen/rnd-design-system'

const open = ref(false)
const date = ref(new Date(2024, 0, 22))
</script>

<template>
  <APopover v-model="open" :panel-width="280" :panel-max-height="320">
    <template #trigger="{ toggle }">
      <AButton variant="secondary" @click="toggle">기간 선택 열기</AButton>
    </template>
    <template #content>
      <ACalendar v-model="date" />
    </template>
  </APopover>
</template>
```

## 참고

- 패널 컨테이너에는 배경·테두리·그림자가 없다. `content` 슬롯에 넣는 내용이 담당한다.
- 패널 컨테이너에 `role`이 없고, 트리거에 `aria-expanded`/`aria-haspopup`을 자동으로 붙이지 않는다. 호출부가 `trigger` 슬롯의 `open`으로 직접 붙여야 한다.
