<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AChoiceCard

Choice Card는 제목과 설명이 붙은 카드 가운데 하나나 여러 개를 고르는 선택 요소입니다.

- 분류: 선택
- 관련: [ARadioGroup](ARadioGroup.md), [ASelect](ASelect.md), [AFormField](AFormField.md)

## 쓰는 경우

- 요금제, 배포 방식, 데이터 유형처럼 고르기 전에 설명을 읽어야 하는 선택(`multiple` 이면 여러 개)
- 선택지마다 고를 수 없는 이유를 함께 보여 줘야 하는 경우

## 쓰지 않는 경우

- 설명 없이 2 ~ 5개 중 하나를 고르는 경우 → ARadioGroup
- 선택지가 6개 이상인 경우 → ASelect
- 설명 없이 여러 개를 고르는 경우 → ACheckbox
- 보기 방식 전환 → ASegmentedControl

## 규칙

- `options` 항목은 `{ value, title, description, disabled }` 다. 다른 선택 컴포넌트의 `label` 이 아니라 `title` 을 쓴다.
- 기본은 하나만 고른다. `v-model` 은 고른 옵션의 `value` 그대로이고, 아직 고르지 않았으면 `null` 이다. `===` 로 비교하므로 숫자와 문자열을 섞지 않는다.
- 설명을 읽고 여러 개를 고르는 경우(배포 대상, 수집할 데이터 유형)에는 `multiple` 을 주고 `v-model` 을 배열(`[]`)로 시작한다.
- 접근성 이름은 `ariaLabel` 로 준다. 화면에 라벨을 보이려면 `AFormField` 로 감싸고 슬롯의 `labelId` 를 `:aria-labelledby="labelId"` 로 넘긴다.
- 고를 수 없는 선택지는 `disabled: true` 로 두고 `description` 에 그 이유를 쓴다.
- 카드 안에 링크나 버튼을 넣는 슬롯이 없다. 자세한 안내 링크는 카드 묶음 밖에 둔다.

## 타입

```ts
interface AChoiceCardProps {
  /** 하나만 고르면 옵션의 value, multiple 이면 value 배열이다 */
  modelValue?: string | number | any[] | null
  options: RndChoiceOption[]
  ariaLabel?: string
  /** form 으로 제출할 때의 필드 이름. 지정하지 않으면 그룹마다 고유한 값이 자동 생성된다 */
  name?: string
  orientation?: 'vertical' | 'horizontal'
  /** 참이면 모든 카드가 비활성이 된다 */
  disabled?: boolean
  /** 참이면 여러 개를 고른다. v-model 은 value 배열이고 표시는 원 안의 체크다 */
  multiple?: boolean
}

interface AChoiceCardEmits {
  'update:modelValue': (value: string | number | any[] | null) => void
}

/** Choice Card 의 선택지 */
interface RndChoiceOption {
  value: RndValue
  title: string
  description?: string
  disabled?: boolean
}

type RndValue = string | number
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { AChoiceCard } from '@mobigen/rnd-design-system'

const value = ref('kubernetes')
const targets = ref(['kubernetes'])
const options = [
  { value: 'kubernetes', title: 'Kubernetes', description: 'Run GPU workloads on a K8s cluster.' },
  { value: 'vm', title: 'Virtual Machine', description: 'Access a cluster to run GPU workloads.' },
  { value: 'bare-metal', title: 'Bare Metal', description: '현재 리전에서 이용할 수 없습니다.', disabled: true }
]
</script>

<template>
  <AChoiceCard v-model="value" :options="options" />
  <AChoiceCard v-model="value" :options="options" orientation="horizontal" />
  <AChoiceCard v-model="targets" :options="options" multiple aria-label="배포 대상" />
</template>
```

## 참고

- `multiple` 이면 숨긴 checkbox 와 `role="group"` 을 쓰고, 표시는 원 안의 체크입니다. 하나만 고를 때의 라디오 점과 모양으로 구분됩니다.
- `multiple` 의 `v-model` 배열은 고른 순서가 아니라 `options` 순서입니다.
