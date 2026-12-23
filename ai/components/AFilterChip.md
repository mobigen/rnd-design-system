<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AFilterChip

Filter Chip은 누를 때마다 필터 값을 켜고 끄는 작은 버튼입니다.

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
- 기본 모양(`outline`)을 쓴다. 칩이 3~4개 이하로 적거나 `radio` 묶음이라 고른 값을 강하게 보여야 할 때만 `variant="solid"` 를 쓴다. 한 화면의 칩 묶음은 같은 모양으로 맞춘다.

## 타입

```ts
interface AFilterChipProps {
  /** outline 은 흰 면과 테두리, 고르면 옅은 주 색 면. solid 는 회색 면, 고르면 주 색으로 꽉 채운다 */
  variant?: 'outline' | 'solid'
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

- 선택 상태를 내부에서 관리하지 않습니다. `active`와 `click`을 호출부가 연결합니다.
- 알약 모양입니다. 기본(`outline`)은 고르지 않은 칩이 흰 면과 테두리, 고른 칩이 옅은 주 색 면(`bg-tone-primary-bg`)에 주 색 테두리와 같은 색 굵은 글자입니다.
- `variant="solid"` 는 고르지 않은 칩이 회색 면, 고른 칩이 주 색으로 꽉 찬 면에 흰 글자입니다.

## 알려진 한계

- 활성 상태의 개수 글자색이 Semantic 토큰이 아닌 팔레트 값 `text-[var(--color-primary-100)]`이라 테마가 바뀌어도 따라 바뀌지 않는다.
