import { z } from 'zod'
import { Catalog } from '@a2ui/web_core'
import { CommonSchemas } from '@a2ui/web_core/v1_0'
import {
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
  BASIC_FUNCTIONS
} from '@a2ui/web_core/catalogs/basic/v1'

// 스파이크용 카탈로그 ID. 실제 도메인은 결정 필요
export const RND_CATALOG_ID = 'https://rnd.example/a2ui/rnd/v1/catalog.json'

// 기본 카탈로그에 없는 rnd 전용 컴포넌트. 기본 카탈로그 API와 같은 방식(zod + CommonSchemas)으로 정의해
// web_core 가 바인딩, 검증, 스키마 생성을 그대로 처리하게 한다.
const AlertApi = {
  name: 'Alert',
  schema: z
    .object({
      variant: z.enum(['info', 'success', 'warning', 'danger']).optional(),
      title: CommonSchemas.DynamicString,
      description: CommonSchemas.DynamicString.optional()
    })
    .describe('상태 메시지. 화면 위쪽에서 결과나 주의 사항을 알린다.')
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

// 기본 카탈로그의 스키마(API)만 가져오고, 그리기는 Vue 레지스트리가 맡는다.
export const rndCatalog = new Catalog(
  RND_CATALOG_ID,
  '1.0',
  [TextApi, ColumnApi, RowApi, CardApi, ButtonApi, TextFieldApi, CheckBoxApi, ChoicePickerApi, DividerApi, TabsApi, AlertApi, BadgeApi],
  BASIC_FUNCTIONS
)
