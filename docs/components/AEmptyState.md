# Empty State

Empty State는 보여 줄 내용이 없을 때 그 자리에 표시하는 안내 요소입니다.

## State

<ClientOnly><Playground name="AEmptyState" /></ClientOnly>

## Code

```vue
<script setup>
import { Inbox, Lock, SearchX } from '@lucide/vue'
import { AEmptyState, AButton } from '@mobigen/rnd-design-system'

function clearFilters() {
  // 검색어와 필터를 비운다
}
</script>

<template>
  <!-- sm: 아이콘 + 설명 한 줄 -->
  <AEmptyState size="sm" :icon="Lock" description="상위 조건을 선택하면 열립니다" />

  <!-- md(기본): 겹친 카드 그림 + 제목 + 설명 + 액션 -->
  <AEmptyState
    :icon="SearchX"
    title="조건에 해당하는 파일이 없습니다"
    description="적용된 조건 3개가 서로 맞지 않을 수 있습니다."
  >
    <AButton variant="secondary">조건 모두 해제</AButton>
  </AEmptyState>

  <!-- 설명 문장 안의 글자 버튼: description 슬롯 -->
  <AEmptyState :icon="Inbox" title="검색 결과가 없습니다">
    <template #description>
      다른 검색어로 찾거나
      <button type="button" class="p-0 border-none bg-transparent font-sans text-sm font-medium text-text-primary underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring" @click="clearFilters">조건을 모두 해제</button>
      해 보세요.
    </template>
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
| `bordered` | true, false (기본 false) |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |
| `description` | 없음 |

## Notes

- md 크기는 아이콘을 겹친 카드 그림 안에 그립니다. 아이콘이 없으면 그림 없이 문구만 보입니다.
- `bordered` 기본값은 `false` 입니다. 본문 빈자리를 점선으로 따로 구분해야 할 때만 켭니다.
- 설명 문장 안에 글자 버튼("조건을 모두 해제")을 넣으려면 `description` 슬롯을 씁니다. 이때 `description` prop 은 쓰지 않습니다.
