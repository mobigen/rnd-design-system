import { RND_CATALOG_ID } from '../core/catalog.js'

// 목 에이전트가 보내는 A2UI v1.0 메시지 시나리오. 플레이그라운드와 scripts/check-a2ui.mjs 가 함께 쓴다.
// 순서대로 적용하는 것을 전제로 한다(2는 1의 surface, 4·5는 3의 surface 를 고친다). 6은 따로 적용해도 된다.

const path = (p) => ({ '@path': p })
const call = (name, args) => ({ '@call': name, args })
const required = (p, message) => ({ condition: call('required', { value: path(p) }), message })
// 선택 입력: 비어 있거나, 형식이 맞아야 한다. 기본 email 검사는 빈 값도 실패로 보기 때문이다.
const optionalEmail = (p, message) => ({
  condition: call('or', { values: [call('not', { value: call('required', { value: path(p) }) }), call('email', { value: path(p) })] }),
  message
})

export const fixtures = [
  {
    key: 'form',
    label: '1. 입력 폼 만들기',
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
            { id: 'title', component: 'Text', text: '과제 참여 신청', variant: 'title' },
            { id: 'status', component: 'Badge', text: '작성 중', tone: 'info' },
            { id: 'card', component: 'Card', child: 'form' },
            { id: 'form', component: 'Column', children: ['formTitle', 'name', 'email', 'team', 'agree', 'divider', 'actions'] },
            { id: 'formTitle', component: 'Text', text: '신청자 정보', variant: 'heading' },
            {
              id: 'name',
              component: 'TextField',
              label: '이름',
              placeholder: '홍길동',
              value: path('/form/name'),
              '@checks': [required('/form/name', '이름을 입력해 주세요.')]
            },
            {
              id: 'email',
              component: 'TextField',
              label: '이메일 (선택)',
              value: path('/form/email'),
              '@checks': [optionalEmail('/form/email', '이메일 형식이 아닙니다.')]
            },
            {
              id: 'team',
              component: 'ChoicePicker',
              label: '소속',
              value: path('/form/team'),
              options: [
                { label: '플랫폼', value: 'platform' },
                { label: '데이터', value: 'data' },
                { label: 'AI', value: 'ai' }
              ],
              '@checks': [required('/form/team', '소속을 골라 주세요.')]
            },
            { id: 'agree', component: 'CheckBox', label: '개인정보 수집에 동의합니다', value: path('/form/agree') },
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
                required('/form/team', '소속이 필요합니다.'),
                { condition: path('/form/agree'), message: '동의가 필요합니다.' }
              ],
              action: {
                event: {
                  name: 'submit_application',
                  context: { name: path('/form/name'), email: path('/form/email'), team: path('/form/team') }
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
    label: '2. 에이전트가 값 채우기',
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
              description: path('/form/name')
            }
          ]
        }
      }
    ]
  },
  {
    key: 'tabs',
    label: '3. 탭 + 늦게 오는 자식',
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
            { id: 'overview', component: 'Text', text: path('/summary') }
          ]
        }
      }
    ]
  },
  {
    key: 'late',
    label: '4. 빠진 자식 도착',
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
    label: '5. 카탈로그에 없는 컴포넌트',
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
  },
  {
    key: 'table',
    label: '6. 표와 설정',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'projects',
          catalogId: RND_CATALOG_ID,
          dataModel: {
            projects: [
              { code: 'P-001', name: '수요 예측 모델', owner: '홍길동', progress: '80%' },
              { code: 'P-002', name: '문서 요약 서비스', owner: '김연구', progress: '45%' },
              { code: 'P-003', name: '이상 탐지 대시보드', owner: '홍길동', progress: '10%' }
            ],
            // 고르지 않은 상태는 null 이 아니라 '' 로 둔다. web_core 0.18.0 의 required 는 null 에 EXPRESSION_ERROR 를 낸다
            selected: '',
            settings: { notify: true }
          },
          components: [
            { id: 'root', component: 'Column', children: ['title', 'table', 'notify', 'open'] },
            { id: 'title', component: 'Text', text: '진행 중인 과제', variant: 'heading' },
            {
              id: 'table',
              component: 'DataTable',
              rowKey: 'code',
              columns: [
                { key: 'code', label: '코드' },
                { key: 'name', label: '과제명' },
                { key: 'owner', label: '담당' },
                { key: 'progress', label: '진행률', align: 'right' }
              ],
              rows: path('/projects'),
              selection: path('/selected')
            },
            { id: 'notify', component: 'Switch', label: '진행률이 바뀌면 알림 받기', value: path('/settings/notify') },
            { id: 'openLabel', component: 'Text', text: '상세 보기' },
            {
              id: 'open',
              component: 'Button',
              child: 'openLabel',
              '@checks': [required('/selected', '과제를 골라 주세요.')],
              action: { event: { name: 'open_project', context: { code: path('/selected'), notify: path('/settings/notify') } } }
            }
          ]
        }
      }
    ]
  }
]
