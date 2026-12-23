# Select

Select는 목록을 펼쳐 값을 고르는 입력칸입니다.

## State

<ClientOnly><Playground name="ASelect" /></ClientOnly>

## Code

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

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | String, Array |
| `multiple` | true, false |
| `searchable` | true, false |
| `emptyText` | String |
| `removeLabel` | String |
| `label` | String |
| `ariaLabel` | String |
| `id` | String |
| `placeholder` | String |
| `options` | `Array` (`string[]` 또는 `{ value, label, disabled }[]`) |
| `disabled` | true, false |
| `error` | String |
| `hint` | String |
| `required` | true, false |
| `size` | sm, md, lg, xl |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | String, Array |

## Methods

| 이름 | 설명 |
| --- | --- |
| `focus()` | 트리거 버튼에 포커스를 줍니다. 템플릿 ref로 호출합니다. |

## Notes

- 폼 제출과 브라우저의 필수 검증은 화면에 보이지 않는 `<select>`(`aria-hidden`, `tabindex="-1"`)가 맡습니다. `name`을 주면 선택된 값이 그 이름으로 제출됩니다.
- 값 배열은 고른 순서가 아니라 `options`의 순서를 따릅니다. 목록에 `aria-multiselectable`이 붙습니다.
- 값은 문자열(또는 문자열 배열)로만 전달됩니다. 숫자 값 옵션은 그대로 쓸 수 없습니다.
