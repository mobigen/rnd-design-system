# Filter Chip

Filter Chip은 누를 때마다 필터 값을 켜고 끄는 작은 버튼입니다.

## State

<ClientOnly><Playground name="AFilterChip" /></ClientOnly>

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `variant` | outline, solid |
| `label` | String (필수) |
| `count` | Number |
| `active` | true, false |
| `disabled` | true, false |
| `radio` | true, false |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `click` | 없음 |

## Notes

- 선택 상태를 내부에서 관리하지 않습니다. `active`와 `click`을 호출부가 연결합니다.
- 알약 모양입니다. 기본(`outline`)은 고르지 않은 칩이 흰 면과 테두리, 고른 칩이 옅은 주 색 면(`bg-tone-primary-bg`)에 주 색 테두리와 같은 색 굵은 글자입니다.
- `variant="solid"` 는 고르지 않은 칩이 회색 면, 고른 칩이 주 색으로 꽉 찬 면에 흰 글자입니다.
