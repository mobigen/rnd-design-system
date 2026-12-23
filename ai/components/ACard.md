<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ACard

Card는 관련된 내용을 테두리 안에 한 덩어리로 묶어 보여 주는 컨테이너입니다.

- 분류: 데이터 보여 주기
- 관련: [ADataTable](ADataTable.md), [AChoiceCard](AChoiceCard.md), [AAccordion](AAccordion.md)

## 쓰는 경우

- 대시보드에서 요약 정보를 칸 단위로 나누는 경우
- 같은 형식의 항목(과제, 데이터셋)을 격자로 둘러보게 하는 경우
- 설정 화면에서 독립된 설정 묶음마다 저장 버튼을 따로 두는 경우

## 쓰지 않는 경우

- 같은 형식의 항목 여러 개를 행과 열로 비교 → ADataTable
- 카드 중 하나를 고르게 하는 경우 → AChoiceCard
- 다른 화면 위에 띄워 확인이나 입력을 받는 내용 → ADialog
- 상세 화면의 정보 묶음, 입력 폼의 섹션 → 소제목과 여백, 가는 선으로 나눈다
- 접어 둘 긴 내용 → AAccordion

## 규칙

- 기본 `width` 가 `300px` 이다. 격자 칸이나 본문 폭을 채우려면 `width="100%"` 를 준다.
- `title` 은 `text-base` 다. 대화상자 제목(`text-lg`)보다 작아 띄운 창과 구분된다. 제목 옆에 배지나 버튼이 필요하면 `header` 슬롯을 쓴다. 이때 `title`, `description` 은 보이지 않는다.
- 버튼은 `footer` 슬롯에 넣는다. 기본 정렬은 `between` 이다. 확인과 취소처럼 오른쪽에 모으려면 `footerAlign="end"` 를 준다.
- 카드 하나에 `variant="primary"` 버튼은 하나만 둔다.
- 페이지에 놓는 카드는 `elevation` 을 0 으로 둔다. 2 이상은 띄운 창처럼 보이고 3 은 대화상자 수준의 그림자다.
- 카드 안에 확인과 취소 버튼만 두지 않는다. 대화상자와 구분되지 않는다. 아래쪽에는 상태 배지와 이동 버튼(`variant="ghost"`)을 둔다.

## 타입

```ts
interface ACardProps {
  title?: string
  description?: string
  /** CSS 너비 값. '100%' 를 주면 부모 폭을 따른다 */
  width?: string
  /** 그림자 단계. 페이지에 놓는 카드는 0 을 쓴다. 2 이상은 띄운 창처럼 보인다 */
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
import { ACard, ABadge, AButton, AProgress } from '@mobigen/rnd-design-system'

const projects = [
  { id: 1, name: '공공문서 이해 모델', agency: 'IITP', rate: 64, status: '진행 중', tone: 'info' },
  { id: 2, name: '설비 이상 탐지', agency: 'KEIT', rate: 38, status: '집행 지연', tone: 'warning' },
  { id: 3, name: '판독 보조 AI', agency: 'KHIDI', rate: 91, status: '정산 중', tone: 'success' }
]
</script>

<template>
  <div class="grid grid-cols-3 gap-4">
    <ACard v-for="p in projects" :key="p.id" width="100%" :title="p.name" :description="p.agency">
      <div class="flex flex-col gap-2">
        <div class="flex justify-between text-sm text-text-secondary">
          <span>집행률</span>
          <span class="tabular-nums">{{ p.rate }}%</span>
        </div>
        <AProgress :value="p.rate" :aria-label="`${p.name} 집행률`" />
      </div>
      <template #footer>
        <ABadge :tone="p.tone" size="sm">{{ p.status }}</ABadge>
        <AButton variant="ghost" size="sm">자세히</AButton>
      </template>
    </ACard>
  </div>
</template>
```

## 참고

- 화면 안에 놓이는 묶음이다. 화면 위에 띄워 확인이나 입력을 받으려면 `ADialog` 를 쓴다. 카드 안에 확인과 취소 버튼만 두면 대화상자와 구분되지 않는다.
- 제목은 `text-base` 로 대화상자 제목(`text-lg`)보다 작다. 페이지에 놓는 카드는 `elevation` 을 0 으로 둔다.
- `width`는 인라인 `style`로 적용된다. 호출부의 `class`로 준 너비(`w-full` 등)보다 우선하므로 폭을 바꾸려면 `width` prop을 써야 한다.
