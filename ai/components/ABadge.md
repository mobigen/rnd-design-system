<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ABadge

Badge는 항목의 상태나 분류를 짧은 글자로 표시하는 작은 라벨입니다. 주로 표의 상태 열, 목록 항목의 유형, 카드의 태그처럼 정보를 빠르게 구분해야 하는 곳에 사용됩니다. 상태용 색과 분류용 색을 나누어 제공하므로, 의미가 정해진 상태와 단순한 구분을 섞지 않고 표현할 수 있습니다.

- 분류: 알림과 상태
- 관련: [AFilterChip](AFilterChip.md), [ATagInput](ATagInput.md), [ADataTable](ADataTable.md), [AAlert](AAlert.md)

## 쓰는 경우

- 표의 상태 열, 목록 항목의 상태(완료, 실패, 대기)
- 항목의 유형, 분야 같은 분류 표시
- 카드나 제목 옆의 짧은 표시("신규", "베타")

## 쓰지 않는 경우

- 눌러서 목록을 거르는 조건 → AFilterChip
- 사용자가 입력하고 지우는 값 → ATagInput
- 문장으로 된 안내나 경고 → AAlert
- 진행률 → AProgress

## 규칙

- 상태는 `success`, `danger`, `warning`, `info` 로, 분류는 `neutral`, `primary`, `blue` 같은 분류 tone 으로 표시한다. 분류에 상태 색을 쓰지 않는다.
- 같은 값은 화면 전체에서 같은 tone 이어야 한다. 값과 tone 을 잇는 객체를 한 곳에 두고 함께 쓴다.
- `tone` 을 생략하면 `default`(어두운 면에 흰 글자)라 가장 눈에 띈다. 목록에 반복되는 배지에는 `tone` 을 명시한다.
- 글자는 한두 단어로 쓴다. 클릭 이벤트를 붙여 버튼처럼 쓰지 않는다.
- `rounded-full` 과 색 클래스로 배지를 직접 만들지 않는다.

## 타입

```ts
interface ABadgeProps {
  tone?: 'default' | 'success' | 'danger' | 'warning' | 'info' | 'neutral' | 'primary' | 'blue' | 'indigo' | 'purple' | 'pink' | 'orange' | 'yellow' | 'lime' | 'teal' | 'brown'
  size?: 'sm' | 'md'
}

interface ABadgeSlots {
  default?: (props: Record<string, never>) => any
}
```

## 예시

```vue
<script setup>
import { ABadge } from '@mobigen/rnd-design-system'
</script>

<template>
  <ABadge>Badge</ABadge>
  <ABadge tone="success">완료</ABadge>
  <ABadge tone="danger">실패</ABadge>
  <ABadge tone="warning">주의</ABadge>
  <ABadge tone="info" size="sm">안내</ABadge>
</template>
```

## 참고

- 색만으로 유형을 구분하면 색각 이상 사용자가 구별하기 어렵다. 배지 글자로도 유형이 드러나게 쓴다.
