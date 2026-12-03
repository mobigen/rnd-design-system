<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ASkeleton

Skeleton은 내용을 불러오는 동안 그 내용이 들어갈 자리를 회색 블록으로 표시하는 요소입니다. 주로 목록, 카드, 상세 화면처럼 화면 구성이 미리 정해진 곳에 사용됩니다. 내용이 들어올 자리를 먼저 보여 주어 불러온 뒤에 화면이 갑자기 밀리지 않게 합니다.

- 분류: 알림과 상태
- 관련: [ASpinner](ASpinner.md), [AProgress](AProgress.md), [AEmptyState](AEmptyState.md)

## 쓰는 경우

- 목록, 카드, 상세 화면처럼 불러온 뒤의 화면 구성이 정해져 있는 곳의 첫 로딩
- 표의 행, 카드 묶음처럼 같은 모양이 반복되는 영역의 자리 표시

## 쓰지 않는 경우

- 버튼을 누른 뒤의 짧은 처리 → AButton `loading`
- 화면 구성을 미리 알 수 없는 로딩 → ASpinner
- 진행률을 알 수 있는 작업 → AProgress
- 불러왔는데 데이터가 없는 경우 → AEmptyState

## 규칙

- 실제 내용의 배치를 그대로 따라 그린다. 글 줄은 `variant="text"` 와 `lines`, 이미지와 카드는 `rect`, 아바타는 `circle` 이다.
- `width`, `height` 는 CSS 값 문자열이다. 실제 내용과 같은 크기로 맞춰 불러온 뒤 화면이 밀리지 않게 한다.
- `circle` 은 `width` 만 준다. 높이는 `width` 와 같게 그려진다.
- 로딩 안내는 감싸는 영역에 `aria-busy="true"` 로 붙이고, 불러오면 지운다.
- 불러오기가 끝나면 Skeleton 을 실제 내용으로 바꾼다. Skeleton 과 내용을 함께 보이지 않는다.
- Skeleton 을 직접 회색 `div` 로 그리지 않는다.

## 타입

```ts
interface ASkeletonProps {
  /** text 는 여러 줄 글, rect 는 이미지·카드, circle 은 아바타 자리 */
  variant?: 'text' | 'rect' | 'circle'
  /** CSS 너비 값. circle 은 이 값을 높이로도 쓴다 */
  width?: string
  /** rect 의 CSS 높이 값 */
  height?: string
  /** text 의 줄 수. 마지막 줄은 짧게 그린다 */
  lines?: number
  animated?: boolean
}
```

## 예시

```vue
<script setup>
import { ASkeleton } from '@mobigen/rnd-design-system'
</script>

<template>
  <div aria-busy="true" class="flex items-center gap-3">
    <ASkeleton variant="circle" width="40px" />
    <ASkeleton :lines="2" width="200px" />
  </div>
</template>
```

## 참고

- Skeleton은 보조기기에 읽히지 않는다. 불러오는 중이라는 사실은 감싸는 영역에 `aria-busy="true"`를 붙여 알린다.
- 짧게 끝나는 작업이나 화면 구성을 미리 알 수 없는 곳에는 Spinner를 쓴다.
