import { z } from 'zod'
import { Catalog } from '@a2ui/web_core'
import { CommonSchemas } from '@a2ui/web_core/v1_0'
import {
  ColumnApi,
  RowApi,
  CardApi,
  ButtonApi,
  TextFieldApi,
  CheckBoxApi,
  ChoicePickerApi,
  DividerApi,
  TabsApi,
  BASIC_FUNCTIONS
} from '@a2ui/web_core/catalogs/basic/v1'

// 카탈로그 ID. 조회 가능한 주소일 필요는 없다. 실제 도메인은 결정 필요
export const RND_CATALOG_ID = 'https://rnd.example/a2ui/rnd/v1/catalog.json'

// 기본 카탈로그 Text 는 caption, body 두 가지라 화면 제목을 표현할 수 없다.
// 디자인 시스템 글자 토큰에 맞춘 variant 를 둔 rnd 전용 Text 로 바꾼다.
const TextApi = {
  name: 'Text',
  schema: z
    .object({
      text: CommonSchemas.DynamicString,
      variant: z
        .enum(['title', 'heading', 'body', 'caption'])
        .optional()
        .describe('title 은 화면 제목, heading 은 묶음 제목, body 는 본문(기본), caption 은 보조 설명.')
    })
    .describe('글자. 마크다운을 쓰지 않는다.')
}

const AlertApi = {
  name: 'Alert',
  schema: z
    .object({
      variant: z.enum(['info', 'success', 'warning', 'danger']).optional(),
      title: CommonSchemas.DynamicString,
      description: CommonSchemas.DynamicString.optional()
    })
    .describe('상태 메시지. 화면 위쪽에서 처리 결과나 주의 사항을 알린다.')
}

const BadgeApi = {
  name: 'Badge',
  schema: z
    .object({
      text: CommonSchemas.DynamicString,
      tone: z.enum(['default', 'success', 'danger', 'warning', 'info', 'neutral', 'primary']).optional()
    })
    .describe('짧은 상태나 분류 표시.')
}

// 기본 카탈로그 스키마를 재사용해 web_core 가 바인딩, 검증, 스키마 생성을 그대로 처리하게 한다.
// 그리기는 Vue 레지스트리(a2ui/vue/registry.js)가 맡는다. 이 목록과 레지스트리는 항상 같아야 한다.
export const RND_COMPONENT_APIS = [
  TextApi,
  ColumnApi,
  RowApi,
  CardApi,
  ButtonApi,
  TextFieldApi,
  CheckBoxApi,
  ChoicePickerApi,
  DividerApi,
  TabsApi,
  AlertApi,
  BadgeApi
]

export function createRndCatalog() {
  return new Catalog(RND_CATALOG_ID, '1.0', RND_COMPONENT_APIS, BASIC_FUNCTIONS)
}
