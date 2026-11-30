# Card

Card는 관련된 내용을 테두리 안에 한 덩어리로 묶어 보여 주는 컨테이너입니다. 주로 설정 묶음, 요약 정보, 짧은 입력 폼처럼 화면을 여러 단위로 나눌 때 사용됩니다. 위쪽에는 제목과 설명을, 아래쪽에는 버튼을 둘 수 있어 각 묶음의 목적과 할 일을 분명하게 보여 줍니다.

## State

<ClientOnly><Playground name="ACard" /></ClientOnly>

## Code

```vue
<script setup>
import { ACard, AInput, AButton } from '@mobigen/rnd-design-system'
</script>

<template>
  <ACard title="Create project" description="Deploy your new project in one-click.">
    <AInput label="Name" placeholder="Name of your project" />
    <template #footer>
      <AButton variant="secondary">Cancel</AButton>
      <AButton variant="primary">Deploy</AButton>
    </template>
  </ACard>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `title` | String |
| `description` | String |
| `width` | String |
| `elevation` | 0, 1, 2, 3 |
| `footerAlign` | between, end, start |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |
| `header` | 없음 |
| `footer` | 없음 |

## Notes

- `width`는 인라인 `style`로 적용된다. 호출부의 `class`로 준 너비(`w-full` 등)보다 우선하므로 폭을 바꾸려면 `width` prop을 써야 한다.
