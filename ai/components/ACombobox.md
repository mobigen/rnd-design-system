<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ACombobox

Combobox는 버튼을 누르면 옵션 목록이 펼쳐지고 그중 하나를 고르는 드롭다운입니다. 주로 정렬 기준이나 표시 개수처럼 라벨 없이 간단하게 값을 바꾸는 곳에 사용됩니다. 라벨이나 오류 표시가 필요한 폼 입력에는 Select를 사용합니다.

- 분류: 선택
- 관련: [ASelect](ASelect.md), [ASegmentedControl](ASegmentedControl.md)

## 쓰는 경우

- 툴바에서 라벨 없이 정렬 기준, 표시 개수를 바꾸는 경우
- 목록 위에서 보기 조건 하나를 간단히 바꾸는 경우

## 쓰지 않는 경우

- 폼 안에서 라벨, 오류 표시가 필요한 선택 → ASelect
- 글자를 입력해 찾아 고르는 경우 → ASelect `searchable`
- 2 ~ 3개의 보기 방식 전환 → ASegmentedControl
- 여러 개를 고르는 경우 → ASelect `multiple`

## 규칙

- 이름과 달리 글자 입력과 검색이 없다. 버튼을 누르면 목록이 열리는 단일 선택이다.
- 라벨이 없으므로 `ariaLabel` 을 반드시 준다("정렬 기준").
- `v-model` 은 고른 옵션의 `value` 그대로다. ASelect 와 달리 숫자 값이 문자열로 바뀌지 않으며 `===` 로 비교하므로 초기값의 형을 옵션과 맞춘다.
- 정렬, 표시 개수처럼 기본값이 있는 설정은 처음부터 값을 넣어 둔다. 비워 둘 때 기본 `placeholder` 는 "선택하세요" 이고, 더 구체적인 안내가 필요할 때만 넘긴다.
- 트리거 기본 폭은 `200px` 이고 긴 항목은 잘린다. 가장 긴 항목이 보이게 `width` 를 준다.

## 타입

```ts
interface AComboboxProps {
  modelValue?: string | number
  options: RndOption[]
  placeholder?: string
  disabled?: boolean
  /** 트리거 너비(CSS 값). 목록은 트리거 너비를 따른다 */
  width?: string
  ariaLabel?: string
}

interface AComboboxEmits {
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
import { ACombobox } from '@mobigen/rnd-design-system'

const value = ref('')
</script>

<template>
  <ACombobox v-model="value" placeholder="과일을 선택하세요" :options="['Apple', 'Banana']" />
</template>
```

## 참고

- 옵션의 `key`로 값을 쓴다. 값이 중복되면 안 된다.
