<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AMenubar

Menubar는 가로로 늘어선 항목 중 현재 선택된 하나를 강조해 보여 주는 메뉴 막대입니다. 주로 화면 안에서 영역이나 모드를 전환하는 상단 메뉴에 사용됩니다. 선택된 항목이 항상 표시되어 사용자가 현재 위치를 쉽게 알 수 있습니다.

- 분류: 이동과 전환
- 관련: [ANavigationMenu](ANavigationMenu.md), [ALineTabs](ALineTabs.md), [ASegmentedControl](ASegmentedControl.md)

## 쓰는 경우

- 한 화면 안에서 작업 영역이나 모드를 전환하는 상단 메뉴 막대
- 편집기, 분석 도구처럼 한 화면에서 여러 작업 모드를 오가는 경우

## 쓰지 않는 경우

- 서비스의 큰 기능 영역 사이 이동, 하위 메뉴가 필요한 경우 → ANavigationMenu
- 한 대상의 여러 정보를 나눠 보는 경우 (개요, 분석, 이력) → ALineTabs
- 같은 내용의 보기 방식 2 ~ 3개 전환 (목록/격자) → ASegmentedControl
- 누르면 동작이 실행되는 메뉴 (파일 열기, 내보내기) → ADropdownMenu

## 규칙

- 항목을 누르면 선택 값만 바뀐다. 하위 메뉴나 동작 실행은 없으며, 바뀐 값에 따른 화면 전환은 호출부가 한다.
- `items` 는 `{ label, value, disabled }` 배열이다. `v-model` 은 항목의 `value` 문자열이고, `value` 가 없으면 `label` 이다.
- `v-model` 초기값을 생략하면 마운트할 때 첫 활성 항목 값이 채워진다. 처음 강조할 항목이 정해져 있으면 그 값을 초기값으로 준다.
- `ariaLabel` 로 무엇을 고르는 막대인지 이름을 준다 (예: "작업 모드").
- 링크(`href`)를 받지 않는다. 주소가 바뀌는 페이지 이동에는 쓰지 않는다.
- 항목에 아이콘을 넣는 슬롯은 없다. 문구만 쓴다.

## 타입

```ts
interface AMenubarProps {
  items: RndTabItem[]
  /** 활성 항목의 value. value 가 없는 항목은 label 을 쓴다 */
  modelValue?: string | null
  /** 메뉴 막대의 접근성 이름. 화면 낭독기가 무엇을 고르는 묶음인지 읽는다 */
  ariaLabel?: string
}

interface AMenubarEmits {
  'update:modelValue': (value: string | null) => void
}

/** 탭, 메뉴 막대 항목. value 가 없으면 label 을 값으로 쓴다 */
interface RndTabItem {
  label: string
  value?: string
  disabled?: boolean
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { AMenubar } from '@mobigen/rnd-design-system'

const menu = ref('File')
const items = [{ label: 'File' }, { label: 'Edit' }, { label: 'View' }, { label: 'Help', disabled: true }]
</script>

<template>
  <AMenubar v-model="menu" :items="items" aria-label="작업 모드" />
</template>
```

## 참고

- 묶음은 `role="toolbar"` 이고 각 항목은 `aria-pressed` 로 선택 상태를 알린다. 방향키, Home, End 로 항목 사이를 옮기고 Tab 키로는 선택된 항목 하나에만 멈춘다.
- `v-model` 초기값이 없으면 첫 활성 항목을 강조하고 마운트할 때 그 값을 `update:modelValue` 로 한 번 보낸다.
- 항목의 `key`로 값(`value`, 없으면 `label`)을 쓴다. 값이 중복되면 안 된다.
