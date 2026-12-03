<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AEmptyState

Empty State는 보여 줄 내용이 없을 때 그 자리에 표시하는 안내 요소입니다. 주로 검색 결과가 없거나 아직 등록한 데이터가 없는 경우에 사용됩니다. 빈 화면 대신 내용이 없는 이유와 다음에 할 수 있는 일을 알려 주어 사용자가 당황하지 않도록 합니다.

- 분류: 알림과 상태
- 관련: [ADataTable](ADataTable.md), [ASkeleton](ASkeleton.md), [AAlert](AAlert.md), [AButton](AButton.md)

## 쓰는 경우

- 검색이나 필터 결과가 0건인 경우
- 아직 등록한 데이터가 없는 목록, 표, 카드 자리
- 상위 조건을 골라야 열리는 영역처럼 지금은 보여 줄 것이 없는 좁은 자리(`size="sm"`)

## 쓰지 않는 경우

- 불러오는 중 → ASkeleton 또는 ASpinner
- 불러오기 실패, 권한 없음 같은 오류 → AAlert (`variant="danger"`)
- 방금 한 동작의 결과 알림 → AToast

## 규칙

- `title` 에는 상황을, `description` 에는 이유와 다음에 할 수 있는 일을 쓴다.
- 다음 동작이 있으면 `default` 슬롯에 `AButton variant="secondary"` 로 넣는다(필터 해제, 첫 항목 만들기).
- 카드나 표처럼 이미 테두리가 있는 곳 안에서는 `:bordered="false"` 로 점선을 끈다. ADataTable 은 `empty` 슬롯에 넣는다.
- `icon` 에는 `@lucide/vue` 컴포넌트를 넘긴다(`:icon="SearchX"`). 문자열 이름은 그려지지 않는다.
- `description` 의 줄바꿈은 `\n` 문자로 넣는다. HTML 태그는 글자로 보인다.
- 사이드바처럼 좁은 자리에는 `size="sm"` 을 쓰고 설명 한 줄만 둔다.

## 타입

```ts
interface AEmptyStateProps {
  icon?: Component | null
  title?: string
  description?: string
  size?: 'sm' | 'md'
  /** 다른 테두리 안(카드·표)에 넣을 때 점선을 끈다 */
  bordered?: boolean
}

interface AEmptyStateSlots {
  default?: (props: Record<string, never>) => any
}
```

## 예시

```vue
<script setup>
import { Lock, SearchX } from '@lucide/vue'
import { AEmptyState, AButton } from '@mobigen/rnd-design-system'
</script>

<template>
  <!-- sm: 아이콘 + 설명 한 줄 -->
  <AEmptyState size="sm" :icon="Lock" description="상위 조건을 선택하면 열립니다" />

  <!-- md(기본): 아이콘 + 제목 + 설명 + 액션 -->
  <AEmptyState
    :icon="SearchX"
    title="조건에 해당하는 파일이 없습니다"
    description="적용된 조건 3개가 서로 맞지 않을 수 있습니다."
  >
    <AButton variant="secondary">조건 모두 해제</AButton>
  </AEmptyState>
</template>
```
