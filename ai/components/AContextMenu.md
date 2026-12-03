<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AContextMenu

Context Menu는 영역을 우클릭하면 그 자리에 나타나는 메뉴입니다. 주로 파일, 표의 행, 캔버스 위 요소처럼 특정 대상에 바로 할 수 있는 동작을 모아 둘 때 사용됩니다. 키보드에서는 Shift+F10이나 메뉴 키로 열 수 있어 마우스 없이도 같은 동작을 실행할 수 있습니다.

- 분류: 동작 실행
- 관련: [ADropdownMenu](ADropdownMenu.md), [ADataTable](ADataTable.md), [AAlertDialog](AAlertDialog.md)

## 쓰는 경우

- 파일, 표의 행, 캔버스 위 요소처럼 특정 대상에 바로 할 수 있는 동작을 우클릭으로 제공하는 경우
- 같은 동작이 버튼이나 ADropdownMenu 로도 이미 제공되고, 익숙한 사용자를 위한 빠른 경로를 더하는 경우

## 쓰지 않는 경우

- 그 동작을 실행할 다른 경로가 없는 경우 → ADropdownMenu (더보기 버튼)
- 화면 전체나 페이지에 대한 동작 → AButton 또는 ADropdownMenu
- 이름으로 명령을 찾는 경우 → ACommand

## 규칙

- 우클릭으로만 제공하지 않는다. 같은 동작을 행의 더보기 버튼(ADropdownMenu)이나 툴바 버튼으로도 둔다.
- 어느 대상에서 열렸는지 알려 주지 않는다. 대상마다 감싸거나, 감싼 안쪽 요소의 `@contextmenu` 에서 대상을 기억해 두고 `select` 에서 쓴다.
- `items` 는 한 단계 배열이다. 묶음 사이는 `{ divider: true }` 항목으로 나눈다.
- 항목에 동작을 구분할 필드(`action` 등)를 함께 넣는다. `select` 는 항목 객체를 그대로 넘기고, 메뉴는 스스로 닫힌다.
- 삭제처럼 되돌릴 수 없는 동작은 `select` 에서 바로 실행하지 않고 AAlertDialog 로 확인받는다.
- 감싸는 요소가 `div` 이므로 인라인 요소 안에 넣지 않는다. 감싼 영역 전체가 우클릭 대상이 된다.

## 타입

```ts
interface AContextMenuProps {
  items: RndMenuItem[]
  /** 메뉴 너비(CSS 값) */
  width?: string
}

interface AContextMenuEmits {
  select: (item: RndMenuItem) => void
}

interface AContextMenuSlots {
  default?: (props: Record<string, never>) => any
}

/** Dropdown Menu, Context Menu 항목 */
interface RndMenuItem {
  label?: string
  /** 단축키 표시 글자 */
  kbd?: string
  icon?: Component
  disabled?: boolean
  /** 참이면 항목 대신 구분선을 그린다 (Context Menu) */
  divider?: boolean
  [key: string]: any
}
```

## 예시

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


## 알려진 한계

- 키보드로 열었는지는 `contextmenu` 이벤트의 좌표·버튼 값으로 추정한다. 브라우저가 키보드 입력에 `button: 2`와 0이 아닌 좌표를 넘기면 그 좌표에 그대로 뜬다.
