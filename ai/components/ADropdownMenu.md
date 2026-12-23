<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ADropdownMenu

Dropdown Menu는 버튼을 누르면 아래로 펼쳐지는 동작 메뉴입니다.

- 분류: 동작 실행
- 관련: [AButton](AButton.md), [AContextMenu](AContextMenu.md), [AAlertDialog](AAlertDialog.md), [AMenubar](AMenubar.md)

## 쓰는 경우

- 계정 메뉴, 더보기 메뉴처럼 자주 쓰지 않는 동작을 버튼 하나에 모으는 경우
- 카드나 표의 행에 동작이 셋 이상이라 버튼을 나열하기 어려운 경우

## 쓰지 않는 경우

- 동작이 한두 개인 경우 → AButton 을 그대로 둔다
- 값 하나를 골라 폼에 저장하는 경우 → ASelect
- 라벨 없이 정렬 기준, 표시 개수를 바꾸는 경우 → ACombobox
- 다른 페이지로 이동하는 주 메뉴 → ANavigationMenu

## 규칙

- `sections` 는 배열의 배열이다. 구획이 하나여도 `[[...]]` 로 넘기고, 구획 사이에 구분선이 그려진다.
- 항목에 동작을 구분할 필드(`action` 등)를 함께 넣고 `select` 에서 나눠 처리한다. `select` 는 항목 객체를 그대로 넘긴다.
- 트리거는 컴포넌트가 그리는 버튼이다. `trigger` 슬롯에는 글자나 아이콘만 넣고 AButton 을 넣지 않는다(버튼 안에 버튼이 된다).
- 아이콘만 있는 트리거는 `iconOnly` 를 켜서 정사각형으로 만든다. `trigger` 슬롯의 아이콘에는 `aria-hidden="true"` 를 붙이고 `ariaLabel` 로 이름을 준다. 표의 행 메뉴는 행을 구분하도록 `ariaLabel` 에 행 이름을 넣는다("고객 DB 관리").
- 표의 행 메뉴는 `iconOnly size="sm" variant="ghost" align="end"` 에 `Ellipsis` 아이콘(16px)을 넣는다. 관리 열 너비는 `'48px'` 정도면 된다.
- AButton 과 나란히 놓으면 `size` 를 그 AButton 과 같은 값으로 준다. 기본은 `xl` 이다.
- 오른쪽 끝에 놓인 트리거는 `align="end"` 로 메뉴 오른쪽 끝을 트리거에 맞춘다.
- 위쪽 막대의 계정 메뉴처럼 아이콘 버튼 옆에 놓는 트리거는 `variant="ghost"` 로 테두리를 뺀다.
- 삭제처럼 되돌릴 수 없는 항목은 맨 아래 구획에 두고, 고르면 AAlertDialog 로 확인받은 뒤 실행한다.
- 항목 아이콘은 `icon` 에 `@lucide/vue` 컴포넌트를 넘긴다. `kbd` 는 표시용 글자이고 단축키 동작은 호출부가 만든다.

## 타입

```ts
interface ADropdownMenuProps {
  label?: string
  heading?: string
  sections: RndMenuItem[][]
  disabled?: boolean
  /** 메뉴 너비(CSS 값) */
  width?: string
  /** 트리거 크기. AButton 의 size 와 같은 값이며 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** 트리거 모양. ghost 는 테두리와 배경이 없어 위쪽 막대의 계정 메뉴처럼 다른 아이콘 버튼 옆에 둘 때 쓴다 */
  variant?: 'secondary' | 'ghost'
  /** 트리거 버튼의 접근성 이름. 트리거에 글자 없이 아이콘만 넣을 때 쓴다 */
  ariaLabel?: string
  /** 참이면 트리거가 좌우 여백 없이 높이와 같은 폭의 정사각형이 된다. 표의 행 메뉴처럼 아이콘 하나만 넣을 때 쓰고 ariaLabel 을 함께 준다 */
  iconOnly?: boolean
  /** 메뉴를 트리거의 어느 쪽 끝에 맞출지 */
  align?: 'start' | 'end'
}

interface ADropdownMenuEmits {
  select: (item: RndMenuItem) => void
}

interface ADropdownMenuSlots {
  trigger?: (props: Record<string, never>) => any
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
import { User, CreditCard, LogOut, Ellipsis } from '@lucide/vue'
import { ADropdownMenu } from '@mobigen/rnd-design-system'

const sections = [
  [
    { label: 'Profile', kbd: '⇧⌘P', icon: User },
    { label: 'Billing', kbd: '⌘B', icon: CreditCard, disabled: true }
  ],
  [{ label: 'Log out', kbd: '⇧⌘Q', icon: LogOut }]
]

function onSelect(item) {
  // item은 sections 안의 원소
}
</script>

<template>
  <ADropdownMenu label="Open Menu" heading="My Account" :sections="sections" @select="onSelect" />

  <!-- 표의 행 메뉴: 정사각 아이콘 트리거 -->
  <ADropdownMenu icon-only size="sm" variant="ghost" align="end" aria-label="고객 DB 관리" :sections="sections" @select="onSelect">
    <template #trigger><Ellipsis :size="16" aria-hidden="true" /></template>
  </ADropdownMenu>
</template>
```

## 참고

- `size` 는 트리거 높이, 좌우 여백, 글자 크기를 같은 값의 AButton `size` 와 맞춥니다. 툴바에서 AButton 과 나란히 놓을 때 같은 값을 줍니다.
- `ariaLabel` 은 트리거 버튼의 접근성 이름입니다. `trigger` 슬롯에 글자 없이 아이콘만 넣을 때 줍니다.
- `iconOnly` 를 켜면 트리거가 좌우 여백 없이 높이와 같은 폭의 정사각형이 됩니다. 표의 행 메뉴처럼 `trigger` 슬롯에 아이콘 하나만 넣을 때 쓰고, `ariaLabel` 을 함께 줍니다.

## 알려진 한계

- 트리거 버튼은 `AButton`을 재사용하지 않고 같은 모양의 스타일과 `size`별 높이·여백·글자 크기를 따로 정의한다. `AButton`의 모양이 바뀌면 함께 고쳐야 한다.
- 버튼 스타일을 `AButton`과 별도로 정의한다. `AButton`의 모양이 바뀌면 함께 고쳐야 한다.
