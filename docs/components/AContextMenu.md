# Context Menu

Context Menu는 영역을 우클릭하면 그 자리에 나타나는 메뉴입니다. 주로 파일, 표의 행, 캔버스 위 요소처럼 특정 대상에 바로 할 수 있는 동작을 모아 둘 때 사용됩니다. 키보드에서는 Shift+F10이나 메뉴 키로 열 수 있어 마우스 없이도 같은 동작을 실행할 수 있습니다.

## State

<ClientOnly><Playground name="AContextMenu" /></ClientOnly>

## Code

```vue
<script setup>
import { AContextMenu } from '@mobigen/rnd-design-system'

const items = [
  { label: 'Back' },
  { label: 'Forward' },
  { label: 'Reload', disabled: true },
  { divider: true },
  { label: 'Show Bookmarks' }
]

function onSelect(item) {
  // item은 items의 원소
}
</script>

<template>
  <AContextMenu :items="items" @select="onSelect">
    <div class="context-area">우클릭 해보세요</div>
  </AContextMenu>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `items` | `Array` (`{ label, kbd, disabled, divider, icon }[]`) (필수) |
| `width` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `select` | 선택된 항목 객체 |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |
