# Empty State

Empty State는 보여 줄 내용이 없을 때 그 자리에 표시하는 안내 요소입니다. 주로 검색 결과가 없거나 아직 등록한 데이터가 없는 경우에 사용됩니다. 빈 화면 대신 내용이 없는 이유와 다음에 할 수 있는 일을 알려 주어 사용자가 당황하지 않도록 합니다.

## State

<ClientOnly><Playground name="AEmptyState" /></ClientOnly>

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `icon` | Object, Function |
| `title` | String |
| `description` | String |
| `size` | sm, md |
| `bordered` | true, false |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |
