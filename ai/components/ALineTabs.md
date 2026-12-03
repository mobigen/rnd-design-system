<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ALineTabs

Line Tabs는 같은 화면 안에서 보기를 전환하는 탭입니다. 주로 개요, 분석, 보고서처럼 한 대상에 대한 여러 정보를 나누어 보여 줄 때 사용됩니다. 선택한 탭 아래로 밑줄이 따라 움직여 지금 어떤 보기를 보고 있는지 알려 줍니다.

- 분류: 이동과 전환
- 관련: [AMenubar](AMenubar.md), [ANavigationMenu](ANavigationMenu.md), [ASegmentedControl](ASegmentedControl.md), [ACard](ACard.md)

## 쓰는 경우

- 한 대상의 여러 정보를 나눠 보는 경우 (개요, 분석, 이력)
- 상세 화면에서 같은 대상의 내용을 영역별로 바꿔 보는 경우
- 탭이 많아 폭을 넘칠 수 있는 경우 (가로 스크롤된다)

## 쓰지 않는 경우

- 서비스의 큰 기능 영역 사이 이동 → ANavigationMenu
- 한 화면 안에서 작업 영역, 모드 전환 (상단 메뉴 막대) → AMenubar
- 같은 내용의 보기 방식 2 ~ 3개 전환 (목록/격자, 정렬 순서) → ASegmentedControl
- 순서대로 입력하는 여러 단계 → AStepper

## 규칙

- 탭 내용은 기본 슬롯에 넣는다. 슬롯의 `value` 로 `v-if` 분기하면 패널의 `role="tabpanel"` 과 탭 연결은 컴포넌트가 붙인다. 호출부가 `role="tabpanel"` 요소를 따로 만들지 않는다.
- `tabs` 는 `{ label, value, disabled }` 배열이다. `value` 를 주고 `v-model` 은 그 `value` 문자열로 비교한다. 숫자 값은 쓰지 않는다.
- `value` 를 생략하면 `label` 이 값이 된다. 문구가 바뀌면 값도 바뀌므로 `value` 를 명시한다.
- `v-model` 초기값을 생략하면 마운트할 때 첫 활성 탭 값이 채워진다. 처음 보여 줄 탭이 정해져 있으면 그 값을 초기값으로 준다.
- 화면에 탭 목록을 설명하는 제목이 없으면 `ariaLabel` 을 준다.
- 탭에 아이콘, 개수 배지를 넣는 슬롯은 없다. 문구만 쓴다.

## 타입

```ts
interface ALineTabsProps {
  tabs: RndTabItem[]
  /** 선택된 탭의 value. value 가 없는 탭은 label 을 쓴다 */
  modelValue?: string | null
  /** 탭 목록의 접근성 이름. 화면에 탭 목록 제목이 따로 없을 때 준다 */
  ariaLabel?: string
}

interface ALineTabsEmits {
  'update:modelValue': (value: string | null) => void
}

interface ALineTabsSlots {
  default?: (props: { value: string | null }) => any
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
import { ALineTabs } from '@mobigen/rnd-design-system'

const tab = ref('overview')
const tabs = [
  { label: '개요', value: 'overview' },
  { label: '분석', value: 'analytics' },
  { label: '보고서', value: 'reports' },
  { label: '보관함', value: 'archived', disabled: true }
]
</script>

<template>
  <ALineTabs v-model="tab" :tabs="tabs" aria-label="데이터셋 정보">
    <template #default="{ value }">
      <OverviewPanel v-if="value === 'overview'" />
      <AnalyticsPanel v-else-if="value === 'analytics'" />
      <ReportsPanel v-else />
    </template>
  </ALineTabs>
</template>
```

## 참고

- 탭이 컨테이너 폭을 넘치면 가로로 스크롤된다. 선택된 탭은 보이는 위치로 자동으로 옮겨진다.
- 기본 슬롯을 주면 탭 목록 아래에 `role="tabpanel"` 패널을 그리고 그 안에 슬롯을 렌더링한다. 패널은 선택된 탭 이름으로 읽히고, 각 탭은 `aria-controls` 로 패널을 가리킨다.
- 기본 슬롯을 주지 않으면 탭 목록만 그린다. 이때 내용 전환과 패널의 ARIA 속성은 호출부가 처리한다.
- `class` 같은 속성은 슬롯 유무와 관계없이 탭 목록에 붙는다. 슬롯을 주면 탭 목록과 패널이 나란히 놓인 두 요소가 되므로, 둘을 함께 배치하려면 바깥 요소로 감싼다.
- `v-model` 초기값이 없으면 첫 활성 탭을 선택하고 마운트할 때 그 값을 `update:modelValue` 로 한 번 보낸다.
- 탭의 `key`로 값(`value`, 없으면 `label`)을 쓴다. 값이 중복되면 안 된다.
