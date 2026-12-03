<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ACommand

Command는 검색어를 입력하면 일치하는 명령이나 항목만 남겨 보여 주는 검색 목록입니다. 주로 단축키로 여는 빠른 실행 창이나 메뉴가 많은 화면의 항목 찾기에 사용됩니다. 메뉴를 하나씩 찾아 들어가지 않고도 원하는 기능으로 바로 이동할 수 있게 합니다.

- 분류: 동작 실행
- 관련: [ADialog](ADialog.md), [ADropdownMenu](ADropdownMenu.md), [ASelect](ASelect.md), [AInput](AInput.md)

## 쓰는 경우

- 단축키로 여는 빠른 실행 창에서 기능 이름을 입력해 바로 실행하는 경우
- 메뉴가 많은 화면에서 이름으로 기능이나 이동할 화면을 찾는 경우

## 쓰지 않는 경우

- 폼에서 정해진 선택지 가운데 값 하나를 고르는 경우 → ASelect (`searchable`)
- 목록이나 표의 데이터를 검색어로 거르는 경우 → AInput (`search`)
- 자주 쓰지 않는 동작 몇 개를 버튼 하나에 모으는 경우 → ADropdownMenu

## 규칙

- 열고 닫는 기능이 없는 패널이다. 빠른 실행 창은 ADialog 안에 넣고, 여는 단축키는 호출부가 듣는다.
- ADialog 에 넣을 때는 대화상자에 `title` 이나 `ariaLabel` 을 준다. 열리면 포커스가 입력창으로 가고, Escape 는 대화상자를 닫는다.
- `select` 를 받으면 동작을 실행하고 대화상자를 닫은 뒤 `reset()` 으로 검색어를 비운다. 선택해도 스스로 닫히거나 비워지지 않는다.
- 항목에 실행 대상을 구분할 필드(`id`, `route` 등)를 함께 넣는다. `select` 는 `items` 의 원소를 그대로 넘긴다.
- 입력창 이름이 `placeholder` 와 달라야 하면 `ariaLabel` 을 준다.
- `hint` 에는 분류("동작", "이동")나 단축키처럼 짧은 글만 넣는다.
- 항목 아이콘은 `icon` 에 `@lucide/vue` 컴포넌트를 넘긴다. 문자열 이름은 그려지지 않는다.

## 타입

```ts
interface ACommandProps {
  placeholder?: string
  groupLabel?: string
  items: RndCommandItem[]
  width?: string
  limit?: number
  emptyText?: string
  /** 입력창의 접근성 이름. 없으면 placeholder 를 쓴다 */
  ariaLabel?: string
  /** 목록 최대 높이(CSS 값). 넘치면 목록 안에서 스크롤한다 */
  maxHeight?: string
}

interface ACommandEmits {
  select: (item: RndCommandItem) => void
}

interface ACommandSlots {
  item?: (props: { item: RndCommandItem; active: boolean }) => any
}

interface ACommandExposed {
  focus: () => void
  reset: () => void
}

/** Command 항목 */
interface RndCommandItem {
  label: string
  hint?: string
  icon?: Component
  disabled?: boolean
  [key: string]: any
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ACommand } from '@mobigen/rnd-design-system'

const commandRef = ref(null)
const items = [
  { label: '새 문서 만들기', hint: '동작' },
  { label: '검색 결과 내보내기', hint: '동작' },
  { label: '설정', hint: '이동', disabled: true }
]

function onSelect(item) {
  // item은 items의 원소
}
</script>

<template>
  <ACommand
    ref="commandRef"
    group-label="필터를 고르거나 파일명을 입력하세요"
    placeholder="명령 또는 파일 검색…"
    :items="items"
    width="420px"
    :limit="10"
    @select="onSelect"
  />
</template>
```

## 참고

- 항목의 `key`로 `label`을 쓴다. `label`이 중복되면 안 된다. 검색도 `label`만 대상으로 한다.

## 알려진 한계

- `groupLabel`은 목록(`listbox`)과 ARIA로 연결되어 있지 않다.
- 입력창 자체에는 포커스 스타일 클래스가 없다(`outline-none`). 포커스 표시는 `styles/base.css`의 `input:focus` 테두리 색 규칙에 의존하며, 입력창 테두리는 아래쪽(`border-b`)뿐이다.
