<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AFilterChip

Filter Chip은 누를 때마다 필터 값을 켜고 끄는 작은 버튼입니다. 주로 검색 결과나 목록 위에 놓여 유형, 상태, 분야 같은 조건으로 결과를 좁힐 때 사용됩니다. 각 값 옆에 해당하는 결과 개수를 함께 보여 줄 수 있어 사용자가 필터를 고르기 전에 결과량을 가늠할 수 있습니다.

- 분류: 선택
- 관련: [ASegmentedControl](ASegmentedControl.md), [ACheckbox](ACheckbox.md), [APopover](APopover.md), [AEmptyState](AEmptyState.md)

## 쓰는 경우

- 검색 결과나 목록 위에서 유형, 상태, 분야 같은 조건을 켜고 끄며 결과를 좁히는 경우
- 값마다 결과 개수를 함께 보여 주고 싶은 경우(`count`)
- 같은 묶음에서 하나만 고르는 크기, 기간 같은 조건(`radio`)

## 쓰지 않는 경우

- 폼에서 값을 골라 저장하는 경우 → ACheckbox 묶음 또는 ARadioGroup
- 목록과 격자처럼 보기 방식을 바꾸는 경우 → ASegmentedControl
- 조건이 많아 한 줄에 다 놓을 수 없는 경우 → APopover 안에 ACheckbox 묶음

## 규칙

- 선택 상태를 갖지 않는다. 호출부가 선택값 배열을 두고 `active` 를 계산하며, `click` 에서 그 배열을 바꾼다.
- 한 묶음의 칩은 `role="group"` 과 `aria-label`(예: "분야")을 준 요소로 감싼다.
- `radio` 칩은 `role="radiogroup"` 과 `aria-label` 을 준 요소로 감싸고, `click` 에서 다른 칩의 `active` 를 끈다.
- `count` 는 숫자로 넘긴다. 개수를 보이지 않을 때는 prop 을 빼거나 `null` 로 둔다.
- `disabled` 는 고르면 결과가 0건이 되는 값에 쓴다. 이미 켜진 칩은 끌 수 있도록 `disabled` 를 주지 않는다.
- 결과가 0건이 되면 목록 자리에 AEmptyState 와 "조건 모두 해제" 버튼을 둔다.

## 타입

```ts
interface AFilterChipProps {
  label: string
  count?: number | null
  active?: boolean
  disabled?: boolean
  /** true 면 한 묶음에서 하나만 고르는 칩으로 보고 role="radio" 와 aria-checked 를 쓴다. 다른 칩을 끄는 일과 radiogroup 으로 감싸는 일은 호출부가 한다 */
  radio?: boolean
}

interface AFilterChipEmits {
  click: () => void
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { AFilterChip } from '@mobigen/rnd-design-system'

const selected = ref(['의료'])
const options = [
  { label: '의료', count: 42 },
  { label: '연구', count: 8 },
  { label: '건강검진', count: 0 }
]

function toggle(label) {
  selected.value = selected.value.includes(label)
    ? selected.value.filter((v) => v !== label)
    : [...selected.value, label]
}
</script>

<template>
  <!-- 다중 선택 토글 -->
  <AFilterChip
    v-for="opt in options"
    :key="opt.label"
    :label="opt.label"
    :count="opt.count"
    :active="selected.includes(opt.label)"
    :disabled="opt.count === 0 && !selected.includes(opt.label)"
    @click="toggle(opt.label)"
  />

  <!-- 상호배타 선택군 -->
  <AFilterChip radio label="전체" :active="true" />
  <AFilterChip radio label="1MB 미만" :active="false" />
</template>
```

## 참고

- 선택 상태를 내부에서 관리하지 않는다. `active`와 `click`을 호출부가 연결한다.

## 알려진 한계

- 활성 상태의 개수 글자색이 Semantic 토큰이 아닌 팔레트 값 `text-[var(--color-primary-100)]`이라 테마가 바뀌어도 따라 바뀌지 않는다.
