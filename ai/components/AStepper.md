<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AStepper

Stepper는 여러 단계로 나뉜 작업에서 지금 몇 번째 단계에 있는지 보여 주는 진행 표시입니다. 주로 데이터 등록, 신청서 작성, 초기 설정처럼 순서대로 입력해야 하는 화면 위쪽에 사용됩니다. 지난 단계는 체크 표시로, 문제가 있는 단계는 빨간 표시로 나타나 남은 작업과 고칠 곳을 한눈에 알 수 있습니다.

- 분류: 이동과 전환
- 관련: [AButton](AButton.md), [ALineTabs](ALineTabs.md), [AProgress](AProgress.md)

## 쓰는 경우

- 데이터 등록, 신청서 작성, 초기 설정처럼 순서대로 입력하는 여러 단계 화면의 위쪽
- 긴 작업에서 지난 단계, 현재 단계, 남은 단계를 함께 보여 줘야 하는 경우

## 쓰지 않는 경우

- 순서 없이 정보를 나눠 보기 → ALineTabs
- 단계 없이 진행률만 알리는 경우 → AProgress
- 한 화면에 다 들어가는 짧은 폼 → 단계를 나누지 않는다

## 규칙

- 현재 단계는 `v-model:current` 로 묶는다. `v-model` 이 아니다.
- `steps` 는 `{ label, description, error }` 객체 배열이다. `label` 은 필수다.
- Stepper 는 표시만 한다. 단계별 본문과 이전, 다음 AButton 은 호출부가 그리고, 버튼에서 `current` 를 바꾼다.
- 다음 단계로 넘어가기 전에 현재 단계의 입력을 검증한다. 문제가 남은 단계는 해당 항목에 `error: true` 를 준다.
- 지난 단계로 돌아가게 하려면 `clickable` 을 켠다. 아직 진행하지 않은 단계로는 이동할 수 없으므로 건너뛰기를 만들지 않는다.
- 단계가 많거나 설명이 길면 `orientation="vertical"` 로 왼쪽에 세운다.
- 한 화면에 Stepper 가 둘 이상이면 각각 다른 `ariaLabel` 을 준다.

## 타입

```ts
interface AStepperProps {
  /** [{ label, description, error }] */
  steps?: RndStep[]
  /** 현재 단계의 순번 (0부터) */
  current?: number
  orientation?: 'horizontal' | 'vertical'
  /** 참이면 지난 단계를 눌러 되돌아갈 수 있다 */
  clickable?: boolean
  ariaLabel?: string
  goLabel?: string
  /** 보조기기에 읽히는 단계 상태 */
  statusLabels?: { complete: string; current: string; upcoming: string; error: string }
}

interface AStepperEmits {
  'update:current': (value: number) => void
}

/** Stepper 단계 */
interface RndStep {
  label: string
  description?: string
  error?: boolean
}
```

## 예시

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

## 참고

- `current`는 0부터 센다.
- `clickable`을 켜면 지난 단계만 눌러 돌아갈 수 있다. 아직 진행하지 않은 단계로 건너뛰는 것은 막는다.
- 단계 버튼은 Stepper가 아니라 화면 아래쪽의 이전, 다음 버튼으로 두는 것이 일반적이다.
