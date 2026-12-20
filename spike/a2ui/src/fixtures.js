import { RND_CATALOG_ID } from './a2ui/catalog.js'

// 목 에이전트가 보내는 A2UI v1.0 메시지 시나리오. 순서대로 적용한다.
const required = (path, message) => ({ condition: { '@call': 'required', args: { value: { '@path': path } } }, message })

export const fixtures = [
  {
    key: 'form',
    label: '1. 입력 폼 만들기 (createSurface)',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'apply',
          catalogId: RND_CATALOG_ID,
          dataModel: { form: { name: '', email: '', team: [], agree: false } },
          components: [
            { id: 'root', component: 'Column', children: ['header', 'card'] },
            { id: 'header', component: 'Row', children: ['title', 'status'], justify: 'spaceBetween' },
            { id: 'title', component: 'Text', text: '과제 참여 신청' },
            { id: 'status', component: 'Badge', text: '작성 중', tone: 'info' },
            { id: 'card', component: 'Card', child: 'form' },
            { id: 'form', component: 'Column', children: ['name', 'email', 'team', 'agree', 'divider', 'actions'] },
            {
              id: 'name',
              component: 'TextField',
              label: '이름',
              placeholder: '홍길동',
              value: { '@path': '/form/name' },
              '@checks': [required('/form/name', '이름을 입력해 주세요.')]
            },
            {
              id: 'email',
              component: 'TextField',
              label: '이메일',
              value: { '@path': '/form/email' },
              '@checks': [
                { condition: { '@call': 'email', args: { value: { '@path': '/form/email' } } }, message: '이메일 형식이 아닙니다.' }
              ]
            },
            {
              id: 'team',
              component: 'ChoicePicker',
              label: '소속',
              value: { '@path': '/form/team' },
              options: [
                { label: '플랫폼', value: 'platform' },
                { label: '데이터', value: 'data' },
                { label: 'AI', value: 'ai' }
              ]
            },
            { id: 'agree', component: 'CheckBox', label: '개인정보 수집에 동의합니다', value: { '@path': '/form/agree' } },
            { id: 'divider', component: 'Divider' },
            { id: 'actions', component: 'Row', children: ['submit'], justify: 'end' },
            { id: 'submitLabel', component: 'Text', text: '신청하기' },
            {
              id: 'submit',
              component: 'Button',
              child: 'submitLabel',
              variant: 'primary',
              '@checks': [
                required('/form/name', '이름이 필요합니다.'),
                { condition: { '@path': '/form/agree' }, message: '동의가 필요합니다.' }
              ],
              action: {
                event: {
                  name: 'submit_application',
                  context: {
                    name: { '@path': '/form/name' },
                    email: { '@path': '/form/email' },
                    team: { '@path': '/form/team' }
                  }
                }
              }
            }
          ]
        }
      }
    ]
  },
  {
    key: 'update',
    label: '2. 에이전트가 값 채우기 (updateDataModel + updateComponents)',
    messages: [
      { version: '1.0', updateDataModel: { surfaceId: 'apply', path: '/form/name', value: '김연구' } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'apply',
          components: [
            { id: 'root', component: 'Column', children: ['notice', 'header', 'card'] },
            {
              id: 'notice',
              component: 'Alert',
              variant: 'success',
              title: '이전 신청서에서 이름을 불러왔습니다.',
              description: { '@path': '/form/name' }
            }
          ]
        }
      }
    ]
  },
  {
    key: 'tabs',
    label: '3. 탭 + 늦게 도착하는 자식 (점진 렌더링)',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'detail',
          catalogId: RND_CATALOG_ID,
          dataModel: { summary: '과제 개요 본문입니다.' },
          components: [
            { id: 'root', component: 'Card', child: 'tabs' },
            {
              id: 'tabs',
              component: 'Tabs',
              tabs: [
                { title: '개요', child: 'overview' },
                { title: '이력', child: 'history' }
              ]
            },
            { id: 'overview', component: 'Text', text: { '@path': '/summary' } }
          ]
        }
      }
    ]
  },
  {
    key: 'late',
    label: '4. 빠진 자식 도착 (updateComponents)',
    messages: [
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'detail',
          components: [{ id: 'history', component: 'Text', text: '2026-12-20 신청서 제출', variant: 'caption' }]
        }
      }
    ]
  },
  {
    key: 'error',
    label: '5. 오류: 카탈로그에 없는 컴포넌트',
    messages: [
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'detail',
          // 루트를 Column 으로 바꿔 기존 탭 카드 아래에 카탈로그에 없는 Chart 를 붙인다
          components: [
            { id: 'root', component: 'Column', children: ['tabsCard', 'chart'] },
            { id: 'tabsCard', component: 'Card', child: 'tabs' },
            { id: 'chart', component: 'Chart', data: [1, 2, 3] }
          ]
        }
      }
    ]
  }
]
