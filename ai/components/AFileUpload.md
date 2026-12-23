<!-- 생성 파일: npm run build:ai. 원본은 ai-src/components, docs/components, types/index.d.ts, BACKLOG.md -->

# AFileUpload

File Upload는 파일을 끌어다 놓거나 파일 선택 창에서 골라 올리는 영역입니다.

- 분류: 값 입력
- 관련: [AProgress](AProgress.md), [AAlert](AAlert.md), [AFormField](AFormField.md)

## 쓰는 경우

- 데이터 파일 등록, 첨부파일 제출처럼 파일을 받는 폼
- 여러 파일을 한 번에 올리고 파일별 진행률과 오류를 보여 줘야 하는 경우(`multiple`)

## 쓰지 않는 경우

- 파일 경로나 URL 을 글자로 받는 경우 → AInput
- 이미 올라간 파일 목록을 보여 주고 관리하는 경우 → ADataTable

## 규칙

- `v-model` 은 `File[]` 이다. 파일 하나만 받아도 배열이고, 빈 값은 `[]` 로 시작한다.
- 컴포넌트는 서버로 보내지 않는다. 호출부가 `File` 을 보내고 진행률을 `progress` 에 `{ [file.name]: 0~100 }` 으로, 실패 문구를 `errors` 에 `{ [file.name]: '...' }` 로 넘긴다.
- `reject` 를 받아 거절 이유(`type`, `size`, `count`, `duplicate`)별 문구를 `error` 로 보여 준다. 받지 않으면 파일이 말없이 빠진다.
- 허용 조건을 `accept`, `maxSize`(바이트), `maxFiles` 에 주고, 같은 조건을 `description` 에 글로 적는다(예: "CSV, XLSX 파일 · 최대 10MB").
- `label` 을 준다. 화면에 라벨을 보이지 않을 때만 `ariaLabel` 을 쓴다. 둘 다 없으면 버튼 이름이 "파일 선택" 뿐이다. `AFormField` 로 감싸지 않는다.
- `required` 는 필수 표시만 한다. 파일이 없을 때의 검증과 `error` 문구는 호출부가 처리한다.

## 타입

```ts
interface AFileUploadProps {
  /** 고른 파일 목록 (File[]) */
  modelValue?: File[]
  multiple?: boolean
  /** input accept 값. 예: '.csv,.xlsx' 또는 'image/*' */
  accept?: string
  /** 파일 하나의 최대 크기(바이트). 0 이면 제한하지 않는다 */
  maxSize?: number
  /** 최대 파일 수. 0 이면 제한하지 않는다 */
  maxFiles?: number
  /** 파일 이름별 업로드 진행률 0~100. 100 이면 완료 표시를 보인다 */
  progress?: Record<string, number>
  /** 파일 이름별 오류 메시지 */
  errors?: Record<string, string>
  label?: string
  /** 화면에 label 을 보이지 않을 때 파일 선택 버튼 이름 앞에 붙일 접근성 이름 */
  ariaLabel?: string
  name?: string
  /** 영역 안에 보이는 안내 (허용 형식, 크기 등) */
  description?: string
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  dropText?: string
  browseText?: string
  removeLabel?: string
  uploadingLabel?: string
  /** required 일 때 보조기기에 읽히는 필수 표시 글 */
  requiredLabel?: string
}

interface AFileUploadEmits {
  'update:modelValue': (value: File[]) => void
  reject: (files: RndRejectedFile[]) => void
}

interface AFileUploadExposed {
  open: () => void
}

/** File Upload 에서 받지 않은 파일과 이유 */
interface RndRejectedFile {
  file: File
  reason: 'type' | 'size' | 'count' | 'duplicate'
}
```

## 예시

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

## 참고

- 아이콘 원은 옅은 하늘색(`bg-tone-blue-bg`)입니다. 마우스를 올리면 면이 아주 옅은 하늘색으로 바뀝니다. 파일을 끌어 오면 면은 하늘색, 테두리는 주 색 점선이 됩니다. 두 경우 모두 아이콘 원은 흰색이 됩니다.
- 컴포넌트는 파일을 고르기만 하고 서버로 보내지 않습니다. 업로드는 호출부가 처리하고 진행률을 `progress`로 넘깁니다.
- `accept`, `maxSize`, `maxFiles`에 맞지 않는 파일은 목록에 넣지 않고 `reject`로 알립니다. `reason`은 type, size, count, duplicate 중 하나입니다.
- `multiple`일 때 목록에 이미 있는 이름의 파일은 `duplicate`로 거절합니다. `progress`와 `errors`를 파일 이름으로 찾기 때문입니다. `multiple`이 아니면 새 파일이 기존 파일을 대신합니다.
- `required`이면 라벨의 별표와 함께 `requiredLabel`이 파일 선택 버튼 이름에 들어가 보조기기가 읽습니다.
- 브라우저에서 하는 형식·크기 확인은 편의용입니다. 서버에서도 같은 조건을 다시 확인해야 합니다.
