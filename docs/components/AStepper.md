# Stepper

Stepper는 여러 단계로 나뉜 작업에서 지금 몇 번째 단계에 있는지 보여 주는 진행 표시입니다. 주로 데이터 등록, 신청서 작성, 초기 설정처럼 순서대로 입력해야 하는 화면 위쪽에 사용됩니다. 지난 단계는 체크 표시로, 문제가 있는 단계는 빨간 표시로 나타나 남은 작업과 고칠 곳을 한눈에 알 수 있습니다.

## State

<ClientOnly><Playground name="AStepper" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { AStepper } from '@mobigen/rnd-design-system'

const current = ref(1)
const steps = [
  { label: '파일 선택', description: 'CSV, XLSX' },
  { label: '항목 연결', description: '열과 필드 매칭' },
  { label: '검증', description: '형식과 중복 확인' },
  { label: '등록', description: '카탈로그에 공개' }
]
</script>

<template>
  <AStepper v-model:current="current" :steps="steps" clickable />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `steps` | `[{ label, description, error }]` |
| `current` | Number |
| `orientation` | horizontal, vertical |
| `clickable` | true, false |
| `ariaLabel` | String |
| `goLabel` | String |
| `statusLabels` | `{ complete, current, upcoming, error }` |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:current` | Number |

## Notes

- `current`는 0부터 센다.
- `clickable`을 켜면 지난 단계만 눌러 돌아갈 수 있다. 아직 진행하지 않은 단계로 건너뛰는 것은 막는다.
- 단계 버튼은 Stepper가 아니라 화면 아래쪽의 이전, 다음 버튼으로 두는 것이 일반적이다.
