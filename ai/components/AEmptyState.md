<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AEmptyState

Empty State는 보여 줄 내용이 없을 때 그 자리에 표시하는 안내 요소입니다.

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
- 점선 테두리(`bordered`)는 기본으로 꺼져 있다. 카드나 표 안에서는 켜지 않는다. ADataTable 은 `empty` 슬롯에 넣는다.
- md 크기는 아이콘을 겹친 카드 그림으로 그린다. 상황에 맞는 아이콘을 준다(검색 결과 없음 `SearchX`, 받은 것 없음 `Inbox`, 파일 없음 `FileX`).
- 설명 문장 안의 짧은 복구 동작은 `description` 슬롯에 글자 버튼(`button` 에 `underline`)으로 넣는다. 동작이 화면의 주요 다음 단계면 `default` 슬롯의 AButton 을 쓴다.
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
  /** 점선 테두리. 본문 빈자리를 따로 구분해야 할 때만 켠다. 카드, 표 안에서는 끈다 */
  bordered?: boolean
}

interface AEmptyStateSlots {
  description?: (props: Record<string, never>) => any
  default?: (props: Record<string, never>) => any
}
```

## 예시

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

## 참고

- md 크기는 아이콘을 겹친 카드 그림 안에 그립니다. 아이콘이 없으면 그림 없이 문구만 보입니다.
- `bordered` 기본값은 `false` 입니다. 본문 빈자리를 점선으로 따로 구분해야 할 때만 켭니다.
- 설명 문장 안에 글자 버튼("조건을 모두 해제")을 넣으려면 `description` 슬롯을 씁니다. 이때 `description` prop 은 쓰지 않습니다.
