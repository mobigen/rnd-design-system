<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AButton

Button은 눌러서 저장, 제출, 삭제 같은 동작을 실행하는 요소입니다.

- 분류: 동작 실행
- 관련: [AAlertDialog](AAlertDialog.md), [ADropdownMenu](ADropdownMenu.md), [ATooltip](ATooltip.md)

## 쓰는 경우

- 저장, 제출, 삭제, 내보내기처럼 누르면 동작이 실행되는 곳
- 대화상자, 카드, 폼 아래의 확인과 취소
- 표의 행이나 카드 안의 작은 동작(`size="sm"`)

## 쓰지 않는 경우

- 다른 페이지로 이동만 하는 경우 → `<a>` 링크 (`text-link hover:underline`)
- 자주 쓰지 않는 동작이 셋 이상인 경우 → ADropdownMenu 로 묶는다
- 켜고 끄는 설정 → ASwitch
- 보기 방식 전환 → ASegmentedControl

## 규칙

- 한 영역(대화상자, 카드, 폼, 페이지 헤더)에 `variant="primary"` 는 하나만 둔다. 나머지는 `secondary`, 덜 중요하면 `ghost` 다.
- `outline` 은 primary 다음으로 눈에 띄어야 하는 동작(내보내기, 미리보기, 조회)에 쓴다. 한 영역에 하나만 두고, 취소나 닫기처럼 물러나는 동작에는 `secondary` 를 쓴다.
- 되돌릴 수 없는 동작은 `variant="danger"` 로 두고, 누르면 AAlertDialog 로 확인받은 뒤 실행한다.
- `variant="inverse"` 는 ASelectionBar 처럼 어두운 면 위에 놓을 때만 쓴다. 흰 면에서는 쓰지 않는다.
- 버튼 순서는 오른쪽 끝에 primary, 그 왼쪽에 secondary 다.
- 폼 제출 버튼은 `type="submit"` 을 명시한다. 기본값은 `button` 이다.
- 처리 중에는 `loading` 을 켠다. 같은 요청이 두 번 가지 않게 클릭이 막힌다.
- `iconOnly` 에는 `aria-label` 을 주고 ATooltip 으로 같은 이름을 보여 준다. 안의 아이콘에는 `aria-hidden="true"` 를 붙인다.
- 아이콘은 `:size="16"` 이다. `iconOnly` 에서만 20 을 쓴다.
- 문구는 동작을 나타내는 동사로 쓴다("저장", "삭제"). 무엇을 하는지 모호한 "확인" 은 피한다.

## 타입

```ts
interface AButtonProps {
  /** outline 은 흰 면에 주 색 테두리와 글자다. primary 다음으로 중요한 동작에 쓴다. inverse 는 선택 막대, 메뉴 면처럼 어두운 면 위에 놓는 글자 버튼이다 */
  variant?: 'primary' | 'outline' | 'secondary' | 'danger' | 'ghost' | 'inverse'
  /** 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  /** 참이면 클릭을 막고 라벨 앞에 회전 아이콘을 보여준다. variant 색은 유지한다 */
  loading?: boolean
  /** 참이면 좌우 여백 없이 높이와 같은 폭의 정사각형이 된다. 접근성 이름은 호출부가 aria-label 로 준다 */
  iconOnly?: boolean
  /** form 안에서 의도치 않게 제출되지 않도록 기본은 button. 제출 버튼은 type="submit" 을 명시한다 */
  type?: 'button' | 'submit' | 'reset'
}

interface AButtonEmits {
  click: (event: MouseEvent) => void
}

interface AButtonSlots {
  default?: (props: Record<string, never>) => any
}
```

## 예시

```vue
<script setup>
import { ChevronRight, Plus, X } from '@lucide/vue'
import { AButton } from '@mobigen/rnd-design-system'
</script>

<template>
  <AButton variant="primary" @click="save">Save changes</AButton>
  <AButton variant="outline">Export</AButton>
  <AButton variant="secondary">Cancel</AButton>
  <AButton variant="primary" disabled>Disabled</AButton>
  <AButton variant="danger" size="md">Delete</AButton>
  <AButton variant="ghost" size="sm">More</AButton>
  <AButton><Plus aria-hidden="true" :size="16" />추가</AButton>
  <AButton variant="secondary">다음<ChevronRight aria-hidden="true" :size="16" /></AButton>
  <AButton icon-only variant="secondary" aria-label="닫기"><X aria-hidden="true" :size="20" /></AButton>
  <AButton :loading="saving">Saving</AButton>
</template>
```

## 참고

- `outline` 은 흰 면에 주 색 테두리와 같은 색 글자입니다. 마우스를 올리면 옅은 주 색 면이 됩니다.
- `inverse` 는 선택 막대나 메뉴 면처럼 어두운 면(`nav-bg`) 위에 놓는 글자 버튼입니다. 흰 면에서는 글자가 잘 보이지 않습니다.
- 다른 컴포넌트 안의 버튼(ADropdownMenu 트리거, APagination 이전·다음, AToast 액션, ASelectionBar 해제)도 AButton 으로 그립니다. 버튼 모양을 바꾸면 이 버튼들도 함께 바뀝니다.
- `iconOnly`는 접근성 이름을 만들어 주지 않습니다. `aria-label`을 주고, 안의 아이콘에는 `aria-hidden="true"`를 붙입니다.

## 알려진 한계

- `primary`를 뺀 variant는 `active` 색이 hover 색과 같아, 마우스로 누르고 있는 동안 색이 더 변하지 않는다.
