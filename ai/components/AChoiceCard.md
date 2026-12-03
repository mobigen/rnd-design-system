<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AChoiceCard

Choice Card는 제목과 설명이 붙은 카드 가운데 하나를 고르는 선택 요소입니다. 주로 요금제, 배포 방식, 데이터 유형처럼 고르기 전에 선택지의 차이를 읽어 봐야 하는 경우에 사용됩니다. 설명을 함께 보여 주어 사용자가 각 선택지를 비교한 뒤 결정할 수 있습니다.

- 분류: 선택
- 관련: [ARadioGroup](ARadioGroup.md), [ASelect](ASelect.md), [AFormField](AFormField.md)

## 쓰는 경우

- 요금제, 배포 방식, 데이터 유형처럼 고르기 전에 설명을 읽어야 하는 선택
- 선택지마다 고를 수 없는 이유를 함께 보여 줘야 하는 경우

## 쓰지 않는 경우

- 설명 없이 2 ~ 5개 중 하나를 고르는 경우 → ARadioGroup
- 선택지가 6개 이상인 경우 → ASelect
- 여러 개를 고르는 경우 → ACheckbox
- 보기 방식 전환 → ASegmentedControl

## 규칙

- `options` 항목은 `{ value, title, description, disabled }` 다. 다른 선택 컴포넌트의 `label` 이 아니라 `title` 을 쓴다.
- 하나만 고른다. `v-model` 은 고른 옵션의 `value` 그대로이며, 아직 고르지 않았으면 `null` 이다. `===` 로 비교하므로 숫자와 문자열을 섞지 않는다.
- 접근성 이름은 `ariaLabel` 로 준다. 화면에 라벨을 보이려면 `AFormField` 로 감싸고 슬롯의 `labelId` 를 `:aria-labelledby="labelId"` 로 넘긴다.
- 고를 수 없는 선택지는 `disabled: true` 로 두고 `description` 에 그 이유를 쓴다.
- 카드 안에 링크나 버튼을 넣는 슬롯이 없다. 자세한 안내 링크는 카드 묶음 밖에 둔다.

## 타입

```ts
interface AChoiceCardProps {
  modelValue?: string | number | null
  options: RndChoiceOption[]
  ariaLabel?: string
  /** form 으로 제출할 때의 필드 이름. 지정하지 않으면 그룹마다 고유한 값이 자동 생성된다 */
  name?: string
  orientation?: 'vertical' | 'horizontal'
  /** 참이면 모든 카드가 비활성이 된다 */
  disabled?: boolean
}

interface AChoiceCardEmits {
  'update:modelValue': (value: string | number | null) => void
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
const options = [
  { value: 'kubernetes', title: 'Kubernetes', description: 'Run GPU workloads on a K8s cluster.' },
  { value: 'vm', title: 'Virtual Machine', description: 'Access a cluster to run GPU workloads.' },
  { value: 'bare-metal', title: 'Bare Metal', description: '현재 리전에서 이용할 수 없습니다.', disabled: true }
]
</script>

<template>
  <AChoiceCard v-model="value" :options="options" />
  <AChoiceCard v-model="value" :options="options" orientation="horizontal" />
</template>
```
