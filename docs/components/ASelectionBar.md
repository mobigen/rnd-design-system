# Selection Bar

Selection Bar는 목록에서 여러 항목을 고르면 화면 아래쪽에 나타나는 동작 막대입니다.

## State

<ClientOnly><Playground name="ASelectionBar" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ASelectionBar, AButton } from '@mobigen/rnd-design-system'

const selectedCount = ref(2)
</script>

<template>
  <ASelectionBar :count="selectedCount" clear-label="선택 해제" @clear="selectedCount = 0">
    <AButton variant="secondary">다운로드</AButton>
  </ASelectionBar>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `count` | Number (필수) |
| `label` | String |
| `clearLabel` | String |
| `reserveSpace` | true, false (기본 true) |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `clear` | 없음 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- `clearLabel`을 넘기면 "선택 해제" 버튼이 붙습니다. 누르면 `clear` 이벤트만 발생하고, 선택은 호출부가 비웁니다.
- 막대는 두 테마 모두 상단 메뉴 막대와 같은 남색 면(`bg-nav-bg`)입니다. 동작 버튼은 `variant="secondary"`, 삭제는 `variant="danger"` 로 둡니다. `primary` 는 막대와 같은 계열의 파랑이라 묻힙니다.
- 막대는 화면 하단에 떠 있습니다. `reserveSpace` 가 참(기본)이면 막대가 떠 있는 동안만 컴포넌트를 놓은 자리에 막대 높이만큼 빈 공간이 생깁니다. 그래서 끝까지 스크롤해도 아래 내용이 가려지지 않습니다. 컴포넌트는 목록 맨 아래(쪽 넘기기 뒤)에 둡니다.
- 막대는 `body` 로 옮겨 그리므로 빈 공간 말고는 놓은 자리의 레이아웃에 영향이 없습니다. 빈 공간이 필요 없는 곳이면 `reserveSpace` 를 끕니다.
