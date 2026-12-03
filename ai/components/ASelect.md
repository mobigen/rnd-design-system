<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# ASelect

Select는 목록을 펼쳐 값을 고르는 폼 입력 요소입니다. 주로 지역, 분류, 담당자처럼 정해진 선택지 가운데 값을 입력받을 때 사용됩니다. 여러 개를 고르거나 글자를 입력해 목록을 좁힐 수 있고, 라벨과 오류 문구를 함께 표시할 수 있습니다.

- 분류: 선택
- 관련: [ACombobox](ACombobox.md), [ARadioGroup](ARadioGroup.md), [AChoiceCard](AChoiceCard.md), [ATagInput](ATagInput.md)

## 쓰는 경우

- 폼에서 정해진 선택지 가운데 하나를 고르는 경우 (지역, 분류, 담당자)
- 선택지가 6개 이상이라 모두 펼쳐 보이기 어려운 경우
- 정해진 선택지 가운데 여러 개를 고르는 경우(`multiple`)

## 쓰지 않는 경우

- 선택지가 2 ~ 5개이고 한눈에 비교해야 하는 경우 → ARadioGroup
- 선택지마다 설명을 읽어야 고를 수 있는 경우 → AChoiceCard
- 라벨 없이 툴바에서 정렬 기준, 표시 개수를 바꾸는 경우 → ACombobox
- 정해지지 않은 값을 자유롭게 입력하는 경우 → ATagInput

## 규칙

- `label` 을 준다. 화면에 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다.
- 오류와 도움말은 `error`, `hint` 로 넘긴다. AFormField 로 감싸지 않는다.
- 선택지가 15개를 넘으면 `searchable` 을 켠다.
- `multiple` 이면 `modelValue` 는 배열이다. 빈 선택은 `[]` 로 시작한다.
- `options` 는 문자열 배열이나 `RndOption` 배열(`label`, `value`, `disabled`)이다. 값은 문자열로 전달되므로 숫자 값이 필요하면 받은 뒤 변환한다.
- 같은 폼의 다른 입력과 `size` 를 맞춘다.

## 타입

```ts
interface ASelectProps {
  /** multiple 이면 값의 배열, 아니면 문자열 */
  modelValue?: string | string[]
  /** 참이면 여러 개를 고를 수 있고 항목에 체크박스가 붙는다. 고른 뒤에도 목록이 닫히지 않는다 */
  multiple?: boolean
  /** 참이면 트리거에 바로 글자를 입력할 수 있고, 입력한 글자가 들어간 항목만 목록에 보인다 */
  searchable?: boolean
  /** 검색 결과가 없을 때의 문구 */
  emptyText?: string
  /** 태그의 삭제 버튼 접근성 이름에 붙는 말 ("서울 삭제") */
  removeLabel?: string
  label?: string
  /** label 없이 쓸 때의 접근성 이름 */
  ariaLabel?: string
  /** 지정하지 않으면 자동 생성된다 */
  id?: string
  placeholder?: string
  options?: RndOption[]
  disabled?: boolean
  error?: string
  /** 오류가 없을 때 선택 아래에 보이는 도움말 */
  hint?: string
  /** 참이면 라벨 뒤에 별표를 붙이고 필수 입력으로 표시한다 */
  required?: boolean
  /** 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

interface ASelectEmits {
  'update:modelValue': (value: string | string[]) => void
}

interface ASelectExposed {
  focus: () => void
}

/** 선택지 (Select, Combobox, RadioGroup, SegmentedControl) */
interface RndOption {
  value: RndValue
  label: string
  disabled?: boolean
}

type RndValue = string | number
```

## 예시

```vue
<script setup>
import { ref } from 'vue'
import { ASelect } from '@mobigen/rnd-design-system'

const value = ref('')
</script>

<template>
  <ASelect v-model="value" label="Default" placeholder="옵션을 선택하세요" :options="['Apple', 'Banana', 'Cherry']" />
</template>
```

여러 개를 고르고 검색하는 형태:

```vue
<script setup>
import { ref } from 'vue'
import { ASelect } from '@mobigen/rnd-design-system'

const cities = ref([])
</script>

<template>
  <ASelect v-model="cities" multiple searchable label="도시" placeholder="도시를 선택하세요" :options="['서울', '부산', '대구']" />
</template>
```

## 참고

- 폼 제출과 브라우저의 필수 검증은 화면에 보이지 않는 `<select>`(`aria-hidden`, `tabindex="-1"`)가 맡는다. `name`을 주면 선택된 값이 그 이름으로 제출된다.
- 값 배열은 고른 순서가 아니라 `options`의 순서를 따른다. 목록에 `aria-multiselectable`이 붙는다.
- 값은 문자열(또는 문자열 배열)로만 전달된다. 숫자 값 옵션을 그대로 쓸 수 없다.
