<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ASheet

Sheet는 화면 오른쪽이나 왼쪽 끝에서 밀려 나오는 패널입니다. 주로 목록을 보면서 항목의 상세 정보를 확인하거나 편집할 때 사용됩니다. Dialog보다 넓은 세로 공간을 쓸 수 있어 입력 항목이 많거나 내용이 긴 작업에 알맞습니다.

- 분류: 겹쳐 띄우기
- 관련: [ADialog](ADialog.md), [AAlertDialog](AAlertDialog.md), [APopover](APopover.md), [ADataTable](ADataTable.md)

## 쓰는 경우

- 목록이나 표를 보면서 한 항목의 상세 정보를 확인하거나 편집하는 경우
- 입력 항목이 많거나 내용이 길어 대화상자에 담기 어려운 경우
- 필터 조건이 많아 버튼 옆 작은 패널로는 부족한 경우

## 쓰지 않는 경우

- 입력 몇 개로 끝나는 짧은 작업이나 확인 → ADialog
- 되돌릴 수 없는 동작의 확인 → AAlertDialog
- 버튼 옆의 작은 설정, 필터 조건 몇 개 → APopover
- 별도 주소가 필요한 독립 작업 → 페이지로 이동한다

## 규칙

- `v-model` 은 열림 여부(boolean)다. 열기 버튼은 `open = true` 만 하고, 닫힘은 컴포넌트가 `update:modelValue` 로 알린다.
- `title` 을 준다. 화면에 제목을 두지 않을 때만 `ariaLabel` 을 쓴다.
- 하단 버튼은 `footer` 슬롯에 둔다. 취소는 슬롯 값 `close` 를 호출하고, 저장은 처리가 끝난 뒤 `v-model` 값을 `false` 로 바꾼다.
- 하단 버튼 배치는 AButton 규칙을 따른다. 오른쪽 끝에 `primary` 하나, 그 왼쪽에 `secondary` 다.
- 본문은 기본 슬롯에 그대로 넣는다. 슬롯이 이미 세로로 쌓고 간격을 주므로 바깥에 간격용 래퍼를 겹쳐 두지 않는다.
- 입력 중 실수로 닫히면 안 되면 `:closable="false"` 를 준다. 배경 클릭과 Escape 만 막히고 닫기 버튼은 남으므로, 닫기 버튼도 막으려면 `:show-close="false"` 를 함께 준다.
- 폭은 `width` 에 CSS 값 문자열로 준다(`width="480px"`). 기본은 `400px` 이다.

## 타입

```ts
interface ASheetProps {
  modelValue?: boolean
  title?: string
  description?: string
  /** 열리는 쪽 */
  side?: 'right' | 'left'
  /** CSS 너비 값. 화면이 좁으면 화면 폭에서 48px 을 뺀 만큼까지 줄어든다 */
  width?: string
  ariaLabel?: string
  /** false 면 배경 클릭과 Escape 로 닫히지 않는다 */
  closable?: boolean
  showClose?: boolean
  closeLabel?: string
}

interface ASheetEmits {
  'update:modelValue': (value: boolean) => void
}

interface ASheetSlots {
  default?: (props: Record<string, never>) => any
  footer?: (props: { close: () => void }) => any
}
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ASheet, AInput, AButton } from '@mobigen/rnd-design-system'

const open = ref(false)
</script>

<template>
  <AButton variant="secondary" @click="open = true">편집</AButton>

  <ASheet v-model="open" title="데이터셋 편집" width="480px">
    <AInput label="데이터셋 이름" />
    <template #footer="{ close }">
      <AButton variant="secondary" @click="close">취소</AButton>
      <AButton variant="primary" @click="open = false">저장</AButton>
    </template>
  </ASheet>
</template>
```

## 참고

- 열려 있는 동안 포커스는 패널 안에서만 움직이고, 닫히면 열기 전에 포커스가 있던 요소로 돌아간다.
- 화면 폭이 좁으면 패널 너비는 화면 폭에서 48px을 뺀 만큼까지 줄어든다.
