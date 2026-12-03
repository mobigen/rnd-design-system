# Tag Input

Tag Input은 키워드나 이메일처럼 여러 개의 짧은 값을 하나씩 태그로 입력하는 입력칸입니다. 주로 검색 키워드, 데이터 태그, 수신자 목록처럼 개수가 정해지지 않은 값을 받을 때 사용됩니다. Enter나 쉼표를 누르면 입력한 글자가 태그로 바뀌고, 여러 줄을 붙여 넣으면 한 번에 여러 태그가 만들어집니다.

## State

<ClientOnly><Playground name="ATagInput" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ATagInput } from '@mobigen/rnd-design-system'

const keywords = ref(['대기질', '미세먼지'])
</script>

<template>
  <ATagInput v-model="keywords" label="키워드" placeholder="입력 후 Enter" :max-tags="5" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | String[] |
| `maxTags` | Number |
| `separators` | String[] |
| `allowDuplicates` | true, false |
| `label` | String |
| `ariaLabel` | String |
| `id` | String |
| `placeholder` | String |
| `hint` | String |
| `error` | String |
| `required` | true, false |
| `disabled` | true, false |
| `removeLabel` | String |
| `maxReachedLabel` | String |
| `size` | sm, md, lg, xl |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | String[] |

## Methods

| 메서드 | 설명 |
| --- | --- |
| `focus()` | 입력칸에 포커스를 준다 |

## Notes

- 입력칸이 비어 있을 때 Backspace를 누르면 마지막 태그가 지워진다.
- 같은 태그는 한 번만 들어간다. 중복을 허용하려면 `allowDuplicates`를 켠다.
- `maxTags`를 넘는 태그는 추가되지 않는다. 도움말 자리에 현재 개수가 함께 표시된다.
- `maxTags`만큼 차면 입력칸이 읽기 전용이 되고, 보조기기에 `maxReachedLabel`을 알린다. 포커스는 남아 있어 Backspace로 마지막 태그를 지울 수 있다.
