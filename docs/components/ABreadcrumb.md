# Breadcrumb

Breadcrumb는 현재 페이지가 전체 메뉴 구조에서 어디에 있는지 보여 주는 경로입니다. 주로 메뉴가 여러 단계로 깊어지는 관리 화면의 페이지 제목 위에 사용됩니다. 상위 단계를 누르면 바로 그 페이지로 이동할 수 있어 뒤로 가기를 여러 번 누르지 않아도 됩니다.

## State

<ClientOnly><Playground name="ABreadcrumb" /></ClientOnly>

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `items` | `[{ label, href }]` |
| `maxItems` | Number |
| `ariaLabel` | String |
| `expandLabel` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `select` | `item`, `event` |

## Notes

- 마지막 항목은 현재 페이지로 보고 링크 없이 굵게 표시한다.
- 라우터를 쓰는 화면에서는 `select`에서 `event.preventDefault()`를 부르고 직접 이동한다.
- `maxItems`보다 항목이 많으면 첫 항목과 끝 항목만 남기고 가운데를 `…`로 접는다. 누르면 전체 경로가 펼쳐진다.
- `maxItems`가 3보다 작으면 접지 않고 전체 경로를 보인다. 첫 항목, 접힘 표시, 마지막 항목을 함께 두려면 최소 3칸이 필요하기 때문이다.
