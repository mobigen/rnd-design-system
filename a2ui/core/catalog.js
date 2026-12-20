import { z } from 'zod'
import { Catalog } from '@a2ui/web_core'
import { CommonSchemas } from '@a2ui/web_core/v1_0'
import {
  ColumnApi,
  RowApi,
  CardApi as BasicCardApi,
  ButtonApi as BasicButtonApi,
  TextFieldApi,
  CheckBoxApi,
  ChoicePickerApi,
  DividerApi,
  TabsApi,
  SliderApi,
  DateTimeInputApi as BasicDateTimeInputApi,
  ModalApi as BasicModalApi,
  BASIC_FUNCTIONS
} from '@a2ui/web_core/catalogs/basic/v1'
import { createOpenUrlImplementation } from './openUrl.js'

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
      variant: z
        .enum(['info', 'success', 'warning', 'danger'])
        .optional()
        .describe('info 는 안내(기본), success 는 처리 완료, warning 은 주의, danger 는 실패나 오류.'),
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
      tone: z
        .enum(['default', 'success', 'danger', 'warning', 'info', 'neutral', 'primary'])
        .optional()
        .describe('상태는 success, danger, warning, info 로, 분류는 neutral, primary 로 나타낸다. 기본은 default.')
    })
    .describe('짧은 상태나 분류 표시.')
}

// 기본 Card 는 자식 하나뿐이다. ACard 머리글(제목, 설명)을 쓰도록 넓힌다.
// 기본 스키마를 extend 하면 toJson 이 스펙 배치(allOf Checkable 등) 대신 속성을 풀어 쓴다. 검증 의미는 같다.
const CardApi = {
  name: 'Card',
  schema: BasicCardApi.schema.extend({
    title: CommonSchemas.DynamicString.optional().describe('카드 머리글 제목. 카드 안 첫 Text 로 제목을 만들지 말고 이것을 쓴다.'),
    description: CommonSchemas.DynamicString.optional().describe('제목 아래 한 줄 설명')
  })
}

// 처리 중 표시(AButton loading). 에이전트가 응답을 기다리는 동안 데이터 모델 값을 바꿔 켠다.
// 되돌릴 수 없는 동작(삭제, 중지)을 위해 danger 스타일과 확인 창(confirm)을 더한다. 기본 카탈로그에는 둘 다 없어
// 4단계 평가에서 "작업 중지"가 확인 없이 주요 버튼으로 나왔다.
const ButtonApi = {
  name: 'Button',
  schema: BasicButtonApi.schema.extend({
    variant: z
      .enum(['default', 'primary', 'borderless', 'danger'])
      .default('default')
      .describe(
        'default 는 보조 버튼, primary 는 화면의 주요 버튼(하나만), borderless 는 테두리 없는 버튼, danger 는 삭제나 중지처럼 되돌릴 수 없는 동작.'
      ),
    confirm: z
      .object({
        title: CommonSchemas.DynamicString.describe('확인 창 제목. 무엇을 하는지 묻는다. 예: "학습 작업을 중지할까요?"'),
        description: CommonSchemas.DynamicString.optional().describe('되돌릴 수 없는 결과를 한 문장으로 알린다'),
        confirmLabel: z.string().optional().describe('확인 버튼 글자. 동작 이름으로 쓴다. 예: "중지". 없으면 "확인"')
      })
      .optional()
      .describe('있으면 누를 때 확인 창을 먼저 띄우고, 사용자가 확인해야 action 을 보낸다. 취소하면 아무것도 보내지 않는다.'),
    loading: CommonSchemas.DynamicBoolean.optional().describe('참이면 누를 수 없고 회전 아이콘을 보인다. 보통 {"@path": "/..."} 로 준다.'),
    // 기본 카탈로그의 action 에는 설명이 없다. 무엇을 실어야 하는지가 가장 자주 틀리는 부분이라 설명을 붙인다
    action: BasicButtonApi.schema.shape.action.describe(
      '누르면 에이전트로 가는 이벤트. context 에 처리에 필요한 값을 모두 경로로 싣는다. 적지 않은 값은 가지 않는다.'
    )
  })
}

const SwitchApi = {
  name: 'Switch',
  schema: z
    .object({
      label: CommonSchemas.DynamicString,
      value: CommonSchemas.DynamicBoolean
    })
    .describe('켜고 끄는 설정. 값은 저장 버튼의 context 로 에이전트에 전한다. 제출 전에 확인을 받는 동의는 CheckBox 를 쓴다.')
}

// 읽기 전용 표. 셀 안에 다른 컴포넌트를 넣지 않는다(디자인 시스템 셀 슬롯은 ID 참조 모델로 옮기기 어렵다).
const DataTableApi = {
  name: 'DataTable',
  schema: z
    .object({
      columns: z
        .array(
          z.object({
            key: z.string().describe('행 객체에서 값을 읽을 키'),
            label: z.string().describe('열 머리글'),
            align: z.enum(['left', 'right', 'center']).optional().describe('숫자 열은 right')
          })
        )
        .min(1)
        .describe('표시할 열. 순서대로 왼쪽부터 그린다.'),
      rows: CommonSchemas.DynamicValue.describe('행 객체 배열. 보통 {"@path": "/..."} 로 데이터 모델의 배열을 가리킨다.'),
      rowKey: z.string().optional().describe('행을 구분하는 키. 기본값 id'),
      selection: CommonSchemas.DynamicValue.optional().describe(
        '고른 행의 키를 쓸 경로. {"@path": "/..."} 로 주면 한 행을 고를 수 있고, 없으면 읽기 전용이다.'
      ),
      emptyText: CommonSchemas.DynamicString.optional()
    })
    .describe('여러 행의 같은 항목을 비교하는 표.')
}

// 기본 DateTimeInput 은 두 enable 값의 기본이 false 라 무엇을 고르는지 흐리다. 값 형식과 함께 설명을 분명히 한다.
// 렌더러는 날짜만이면 ADatePicker, 시간이 들어가면 브라우저 기본 입력(time, datetime-local)으로 그린다.
const DateTimeInputApi = {
  name: 'DateTimeInput',
  schema: BasicDateTimeInputApi.schema.extend({
    value: CommonSchemas.DynamicString.describe(
      '고른 값을 쓸 경로. 보통 {"@path": "/..."}. 형식은 날짜 "2026-12-24", 시간 "14:30", 날짜와 시간 "2026-12-24T14:30". 처음에는 빈 문자열.'
    ),
    enableDate: z.boolean().optional().describe('날짜를 고르게 한다. 날짜 입력이면 true 로 준다.'),
    enableTime: z.boolean().optional().describe('시간을 고르게 한다. 둘 다 없으면 날짜만 고른다.')
  })
}

// 기본 Modal 은 제목이 없어 창에 접근성 이름이 붙지 않는다. ADialog 머리글 제목을 쓰도록 title 을 더한다.
const ModalApi = {
  name: 'Modal',
  schema: BasicModalApi.schema.extend({
    trigger: BasicModalApi.schema.shape.trigger.describe(
      '화면에 보이는 컴포넌트 id(보통 Button). 누르면 창이 열린다. 이 버튼의 action 은 보내지 않는다.'
    ),
    content: BasicModalApi.schema.shape.content.describe('창 안에 그릴 컴포넌트 id(보통 Column).'),
    title: CommonSchemas.DynamicString.optional().describe('창 제목. 창 안 첫 Text 로 제목을 만들지 말고 이것을 쓴다.')
  })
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
  BadgeApi,
  SwitchApi,
  DataTableApi,
  DateTimeInputApi,
  SliderApi,
  ModalApi
]

// 카탈로그 문서 머리 정보. a2ui/catalog/catalog.json 을 만들 때 쓴다.
export const RND_CATALOG_META = {
  title: 'rnd 디자인 시스템 카탈로그',
  description: '@mobigen/rnd-design-system 컴포넌트로 그리는 A2UI v1.0 카탈로그'
}

// 렌더러용 카탈로그. instructions 는 에이전트에게만 필요하므로 기본값은 비워 둔다.
// 에이전트에 줄 문서는 a2ui/catalog/catalog.json(빌드 결과)을 쓴다.
// openUrl 은 URL 보안 정책을 지키는 우리 구현으로 바꾼다(openUrl.js). allowedUrlOrigins 를 주면 그 origin 만 연다.
export function createRndCatalog({ instructions, allowedUrlOrigins } = {}) {
  const functions = BASIC_FUNCTIONS.map((f) =>
    f.name === 'openUrl' ? createOpenUrlImplementation({ allowedOrigins: allowedUrlOrigins }) : f
  )
  return new Catalog(RND_CATALOG_ID, '1.0', RND_COMPONENT_APIS, functions, {
    ...RND_CATALOG_META,
    ...(instructions ? { instructions } : {})
  })
}
