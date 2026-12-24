<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ASegmentedControl

Segmented Control은 두세 개의 선택지 중 하나를 고르는, 서로 붙은 버튼 묶음입니다.

- 분류: 선택
- 관련: [ARadioGroup](ARadioGroup.md), [ALineTabs](ALineTabs.md), [AMenubar](AMenubar.md), [AButton](AButton.md)

## 쓰는 경우

- 같은 내용의 보기 방식 2 ~ 3개를 바꾸는 경우 (목록/격자, 정렬 순서, 밀도)
- 툴바, 카드 머리에서 누르는 즉시 화면에 반영되는 가벼운 선택

## 쓰지 않는 경우

- 폼에서 저장할 값을 고르는 경우 → ARadioGroup
- 한 대상의 다른 정보를 나눠 보는 경우 (개요, 분석, 이력) → ALineTabs
- 한 화면 안에서 작업 영역, 모드 전환 (상단 메뉴 막대) → AMenubar
- 서비스 기능 영역 사이 이동 → ANavigationMenu

## 규칙

- `ariaLabel` 을 준다("보기 방식"). 라벨을 보여 주는 슬롯이 없다.
- `v-model` 은 필수이고 `options` 중 하나의 `value` 로 시작한다. 빈 값으로 시작하지 않는다.
- `options` 는 `{ value, label, disabled }` 배열이다. 아이콘 슬롯이 없으므로 `label` 은 짧은 글자로 쓴다.
- 고르면 즉시 화면에 반영한다. 적용 버튼을 따로 두지 않는다.
- 같은 툴바의 다른 컨트롤과 높이를 `size` 로 맞춘다. 버튼을 감싼 바탕에 안쪽 여백(2px)이 있어 바깥 높이가 버튼보다 4px 크다. `sm` 은 바깥 32px 로 `size="md"` 인 `AInput`, `ASelect`, `AButton` 과 높이가 같고, `md` 는 36px 다.

## 타입

```ts
interface ASegmentedControlProps {
  modelValue: string | number
  options: RndOption[]
  /** [{ value, label, disabled }] */
  ariaLabel?: string
  /** 참이면 모든 옵션이 비활성이 된다 */
  disabled?: boolean
  /** 기본 sm 은 size prop 이 없던 때의 모양(28px)과 같다 */
  size?: 'sm' | 'md'
}

interface ASegmentedControlEmits {
  'update:modelValue': (value: string | number) => void
}

/** 선택지 (Select, Combobox, RadioGroup, SegmentedControl) */
interface RndOption {
  value: RndValue
  label: string
  disabled?: boolean
}

type RndValue = string | number
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ASegmentedControl } from '@mobigen/rnd-design-system'

const density = ref('comfortable')
const options = [
  { value: 'compact', label: '좁게' },
  { value: 'comfortable', label: '보통' },
  { value: 'spacious', label: '넓게' }
]
</script>

<template>
  <ASegmentedControl v-model="density" :options="options" aria-label="데모 밀도" />
</template>
```
