# Tag Input

Tag Input은 키워드나 이메일처럼 여러 개의 짧은 값을 하나씩 태그로 입력하는 입력칸입니다.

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
| `focus()` | 입력칸에 포커스를 줍니다 |

## Notes

- 태그는 옅은 파랑 면에 파란 글자입니다. 지우기 버튼은 흐리게 두고, 마우스를 올리면 흰 면과 진한 글자로 바뀝니다.
- 입력칸이 비어 있을 때 Backspace를 누르면 마지막 태그가 지워집니다.
- 같은 태그는 한 번만 들어갑니다. 중복을 허용하려면 `allowDuplicates`를 켭니다.
- `maxTags`를 넘는 태그는 추가되지 않습니다. 도움말 자리에 현재 개수가 함께 표시됩니다.
- `maxTags`만큼 차면 입력칸이 읽기 전용이 되고, 보조기기에 `maxReachedLabel`을 알립니다. 포커스는 남아 있어 Backspace로 마지막 태그를 지울 수 있습니다.
