<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ASpinner

Spinner는 작업이 진행 중이라는 것을 회전하는 원으로 알리는 표시입니다. 주로 버튼을 누른 뒤의 처리, 짧은 조회처럼 끝나는 시점을 알 수 없는 작업에 사용됩니다. 화면이 멈춘 것이 아니라 처리 중이라는 것을 알려 사용자가 같은 동작을 반복하지 않게 합니다.

- 분류: 알림과 상태
- 관련: [AButton](AButton.md), [ASkeleton](ASkeleton.md), [AProgress](AProgress.md)

## 쓰는 경우

- 짧은 조회처럼 끝나는 시점을 알 수 없는 처리
- 화면 구성을 미리 알 수 없는 영역의 로딩

## 쓰지 않는 경우

- 버튼을 누른 뒤의 처리 → AButton `loading`
- 화면 구성이 정해진 목록, 카드의 첫 로딩 → ASkeleton
- 진행률을 알 수 있는 작업 → AProgress

## 규칙

- `label` 에 무엇을 하는 중인지 쓴다("목록을 불러오는 중"). 기본값은 "불러오는 중" 이다.
- 글자를 화면에 보이려면 `showLabel` 을 켠다. 꺼도 `label` 은 보조기기에 읽히므로 비워 두지 않는다.
- 크기는 `size` 로 정한다(`sm` 16px, `md` 24px, `lg` 32px). 임의 크기를 class 로 주지 않는다.
- 한 영역에는 Spinner 를 하나만 둔다. 영역 안 항목마다 두지 않는다.
- 영역을 불러오는 중이면 감싸는 요소에 `aria-busy="true"` 를 함께 붙인다.

## 타입

```ts
interface ASpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  /** 참이면 아이콘 옆에 label 글자를 보인다 */
  showLabel?: boolean
}
```

## 예시

```vue
<script setup>
import { ASpinner } from '@mobigen/rnd-design-system'
</script>

<template>
  <ASpinner show-label label="데이터를 불러오는 중" />
</template>
```

## 참고

- `showLabel`이 꺼져 있어도 `label`은 보조기기에 읽힌다.
- 진행률을 알 수 있는 작업에는 Progress를 쓴다.
