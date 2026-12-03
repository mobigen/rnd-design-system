<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ACard

Card는 관련된 내용을 테두리 안에 한 덩어리로 묶어 보여 주는 컨테이너입니다. 주로 설정 묶음, 요약 정보, 짧은 입력 폼처럼 화면을 여러 단위로 나눌 때 사용됩니다. 위쪽에는 제목과 설명을, 아래쪽에는 버튼을 둘 수 있어 각 묶음의 목적과 할 일을 분명하게 보여 줍니다.

- 분류: 데이터 보여 주기
- 관련: [ADataTable](ADataTable.md), [AChoiceCard](AChoiceCard.md), [AAccordion](AAccordion.md)

## 쓰는 경우

- 설정 묶음, 요약 정보처럼 관련 내용을 한 덩어리로 묶는 경우
- 대시보드에서 화면을 여러 단위로 나누는 경우
- 짧은 입력 폼과 그 아래 버튼을 한 묶음으로 두는 경우

## 쓰지 않는 경우

- 같은 형식의 항목 여러 개를 행과 열로 비교 → ADataTable
- 카드 중 하나를 고르게 하는 경우 → AChoiceCard
- 다른 화면 위에 띄우는 내용 → ADialog
- 접어 둘 긴 내용 → AAccordion

## 규칙

- 기본 `width` 가 `300px` 이다. 격자 칸이나 본문 폭을 채우려면 `width="100%"` 를 준다.
- `title` 은 `text-2xl` 로 크게 보인다. 작은 제목이나 제목 옆에 배지, 버튼이 필요하면 `header` 슬롯을 쓴다. 이때 `title`, `description` 은 보이지 않는다.
- 버튼은 `footer` 슬롯에 넣는다. 기본 정렬은 `between` 이다. 확인과 취소처럼 오른쪽에 모으려면 `footerAlign="end"` 를 준다.
- 카드 하나에 `variant="primary"` 버튼은 하나만 둔다.
- 페이지에 놓는 카드는 `elevation` 을 기본 0 으로 둔다. 3 은 대화상자 수준의 그림자다.

## 타입

```ts
interface ACardProps {
  title?: string
  description?: string
  /** CSS 너비 값. '100%' 를 주면 부모 폭을 따른다 */
  width?: string
  elevation?: 0 | 1 | 2 | 3
  footerAlign?: 'between' | 'end' | 'start'
}

interface ACardSlots {
  header?: (props: Record<string, never>) => any
  default?: (props: Record<string, never>) => any
  footer?: (props: Record<string, never>) => any
}
```

## 예시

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

## 참고

- `width`는 인라인 `style`로 적용된다. 호출부의 `class`로 준 너비(`w-full` 등)보다 우선하므로 폭을 바꾸려면 `width` prop을 써야 한다.
