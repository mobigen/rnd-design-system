<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ABreadcrumb

Breadcrumb는 현재 페이지가 전체 메뉴 구조에서 어디에 있는지 보여 주는 경로입니다. 주로 메뉴가 여러 단계로 깊어지는 관리 화면의 페이지 제목 위에 사용됩니다. 상위 단계를 누르면 바로 그 페이지로 이동할 수 있어 뒤로 가기를 여러 번 누르지 않아도 됩니다.

- 분류: 이동과 전환
- 관련: [ANavigationMenu](ANavigationMenu.md), [AStepper](AStepper.md), [ALineTabs](ALineTabs.md)

## 쓰는 경우

- 메뉴가 여러 단계로 깊은 관리 화면에서 페이지 제목 위에 현재 위치를 보여 주는 경우
- 상세 화면에서 상위 목록으로 바로 돌아갈 경로가 필요한 경우

## 쓰지 않는 경우

- 서비스의 큰 기능 영역 사이 이동 → ANavigationMenu
- 순서대로 진행하는 단계 표시 → AStepper
- 같은 화면 안의 영역 전환 → ALineTabs

## 규칙

- `items` 는 최상위부터 현재 페이지까지 순서대로 `{ label, href }` 를 넣는다. 마지막 항목은 링크로 그리지 않으므로 `href` 가 필요 없다.
- 중간 항목에 `href` 가 없으면 링크가 아닌 글자로 보인다. 이동할 수 있는 상위 단계에는 `href` 를 준다.
- Vue Router 를 쓰면 `@select="(item, e) => { e.preventDefault(); router.push(item.href) }"` 로 이동한다.
- `maxItems` 는 3 이상일 때만 가운데를 접는다. 1, 2 는 0 과 같이 접지 않는다.
- 페이지 제목 바로 위에 두고, 마지막 항목은 페이지 제목과 같은 문구로 쓴다.

## 타입

```ts
interface ABreadcrumbProps {
  /** [{ label, href }] 마지막 항목이 현재 페이지다 */
  items?: RndBreadcrumbItem[]
  /** 항목이 이보다 많으면 첫 항목과 마지막 몇 개만 두고 가운데를 접는다. 0 이면 접지 않는다 */
  maxItems?: number
  ariaLabel?: string
  expandLabel?: string
}

interface ABreadcrumbEmits {
  select: (item: RndBreadcrumbItem, event: MouseEvent) => void
}

/** Breadcrumb 항목. 마지막 항목이 현재 페이지다 */
interface RndBreadcrumbItem {
  label: string
  href?: string
  [key: string]: any
}
```

## 예시

```vue
<script setup>
import { ABreadcrumb } from '@mobigen/rnd-design-system'

const items = [
  { label: '홈', href: '/' },
  { label: '데이터 관리', href: '/data' },
  { label: '데이터셋', href: '/data/datasets' },
  { label: '상세 정보' }
]
</script>

<template>
  <ABreadcrumb :items="items" />
</template>
```

## 참고

- 마지막 항목은 현재 페이지로 보고 링크 없이 굵게 표시한다.
- 라우터를 쓰는 화면에서는 `select`에서 `event.preventDefault()`를 부르고 직접 이동한다.
- `maxItems`보다 항목이 많으면 첫 항목과 끝 항목만 남기고 가운데를 `…`로 접는다. 누르면 전체 경로가 펼쳐진다.
- `maxItems`가 3보다 작으면 접지 않고 전체 경로를 보인다. 첫 항목, 접힘 표시, 마지막 항목을 함께 두려면 최소 3칸이 필요하기 때문이다.
