# File Upload

File Upload는 파일을 끌어다 놓거나 파일 선택 창에서 골라 올리는 영역입니다. 주로 데이터 파일 등록, 첨부파일 제출처럼 사용자의 파일을 받아야 하는 화면에 사용됩니다. 고른 파일은 아래 목록에 이름과 크기로 표시되고, 업로드 진행률과 파일별 오류도 함께 보여 줄 수 있습니다.

## State

<ClientOnly><Playground name="AFileUpload" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { AFileUpload } from '@mobigen/rnd-design-system'

const files = ref([])
const progress = ref({})

function onReject(list) {
  console.log(list.map(({ file, reason }) => `${file.name}: ${reason}`))
}
</script>

<template>
  <AFileUpload
    v-model="files"
    label="데이터 파일"
    description="CSV, XLSX 파일 · 최대 10MB"
    accept=".csv,.xlsx"
    :max-size="10 * 1024 * 1024"
    :progress="progress"
    multiple
    @reject="onReject"
  />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | File[] |
| `multiple` | true, false |
| `accept` | String |
| `maxSize` | Number |
| `maxFiles` | Number |
| `progress` | `{ 파일 이름: 0~100 }` |
| `errors` | `{ 파일 이름: String }` |
| `label` | String |
| `ariaLabel` | String |
| `name` | String |
| `description` | String |
| `hint` | String |
| `error` | String |
| `required` | true, false |
| `disabled` | true, false |
| `dropText` | String |
| `browseText` | String |
| `removeLabel` | String |
| `uploadingLabel` | String |
| `requiredLabel` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | File[] |
| `reject` | `[{ file, reason }]` |

## Methods

| 메서드 | 설명 |
| --- | --- |
| `open()` | 파일 선택 창을 연다 |

## Notes

- 컴포넌트는 파일을 고르기만 하고 서버로 보내지 않는다. 업로드는 사용하는 쪽에서 처리하고 진행률은 `progress`로 넘긴다.
- `accept`, `maxSize`, `maxFiles`에 맞지 않는 파일은 목록에 넣지 않고 `reject`로 알린다. `reason`은 type, size, count, duplicate 중 하나다.
- `multiple`일 때 목록에 이미 있는 이름의 파일은 `duplicate`로 거절한다. `progress`와 `errors`를 파일 이름으로 찾기 때문이다. `multiple`이 아니면 새 파일이 기존 파일을 바꾼다.
- `required`이면 라벨의 별표와 함께 `requiredLabel`이 파일 선택 버튼 이름에 들어가 보조기기에 읽힌다.
- 브라우저에서 확인하는 형식과 크기는 편의를 위한 것이다. 서버에서도 같은 조건을 다시 확인해야 한다.
