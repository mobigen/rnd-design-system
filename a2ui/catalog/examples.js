import { RND_CATALOG_ID } from '../core/catalog.js'

// 에이전트 시스템 프롬프트(system-prompt.md)에 붙는 작성 예시. build:a2ui 가 jsonl 블록으로 옮기고,
// check:a2ui 가 그대로 그려지는지 검사한다.
// 평가 시나리오(eval/a2ui/scenarios.mjs)와 영역이 겹치지 않게 골랐다. 겹치면 LLM 이 예시를 베껴 평가가 부풀기 때문이다.

const path = (p) => ({ '@path': p })
const call = (name, args) => ({ '@call': name, args })
const required = (p, message) => ({ condition: call('required', { value: path(p) }), message })

export const examples = [
  {
    title: '입력 폼',
    turns: [
      {
        input:
          '사내 교육 신청 화면을 만들어 줘. 과정은 Vue 기초, LLM 활용, 데이터 시각화 중 하나를 고르고, 희망 차수는 1차(3월)와 2차(4월) 중에서 고른다. 요청 사항은 선택이야.',
        output: [
          {
            version: '1.0',
            createSurface: {
              surfaceId: 'training',
              catalogId: RND_CATALOG_ID,
              dataModel: { form: { course: [], round: [], note: '' } },
              components: [
                { id: 'root', component: 'Column', children: ['title', 'card'] },
                { id: 'title', component: 'Text', text: '사내 교육 신청', variant: 'title' },
                { id: 'card', component: 'Card', title: '신청 정보', child: 'form' },
                { id: 'form', component: 'Column', children: ['course', 'round', 'note', 'actions'] },
                {
                  id: 'course',
                  component: 'ChoicePicker',
                  label: '과정',
                  value: path('/form/course'),
                  options: [
                    { label: 'Vue 기초', value: 'Vue 기초' },
                    { label: 'LLM 활용', value: 'LLM 활용' },
                    { label: '데이터 시각화', value: '데이터 시각화' }
                  ],
                  '@checks': [required('/form/course', '과정을 골라 주세요.')]
                },
                {
                  id: 'round',
                  component: 'ChoicePicker',
                  label: '희망 차수',
                  value: path('/form/round'),
                  options: [
                    { label: '1차 (3월)', value: '1차' },
                    { label: '2차 (4월)', value: '2차' }
                  ],
                  '@checks': [required('/form/round', '차수를 골라 주세요.')]
                },
                { id: 'note', component: 'TextField', label: '요청 사항 (선택)', variant: 'longText', value: path('/form/note') },
                { id: 'actions', component: 'Row', children: ['submit'], justify: 'end' },
                { id: 'submitLabel', component: 'Text', text: '신청하기' },
                {
                  id: 'submit',
                  component: 'Button',
                  child: 'submitLabel',
                  variant: 'primary',
                  '@checks': [required('/form/course', '과정이 필요합니다.'), required('/form/round', '차수가 필요합니다.')],
                  action: {
                    event: {
                      name: 'submit_training',
                      context: { course: path('/form/course'), round: path('/form/round'), note: path('/form/note') }
                    }
                  }
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: '결과 표와 후속 처리',
    turns: [
      {
        input:
          '어젯밤 서버 점검 결과를 보여 줘. web-01 정상, web-02 디스크 92%, db-01 정상, batch-01 응답 없음. 문제 있는 서버는 골라서 다시 점검을 요청할 수 있게 해 줘.',
        output: [
          {
            version: '1.0',
            createSurface: {
              surfaceId: 'inspection',
              catalogId: RND_CATALOG_ID,
              dataModel: {
                summary: { failed: 2 },
                servers: [
                  { name: 'web-01', status: '정상' },
                  { name: 'web-02', status: '디스크 92%' },
                  { name: 'db-01', status: '정상' },
                  { name: 'batch-01', status: '응답 없음' }
                ],
                selected: '',
                recheck: { running: false }
              },
              components: [
                { id: 'root', component: 'Column', children: ['alert', 'title', 'table', 'actions'] },
                {
                  id: 'alert',
                  component: 'Alert',
                  variant: 'warning',
                  title: call('formatString', { value: '서버 ${/summary/failed}대에서 문제가 발견되었습니다.' }),
                  description: '표에서 서버를 고르고 다시 점검을 요청할 수 있습니다.'
                },
                { id: 'title', component: 'Text', text: '서버 점검 결과', variant: 'title' },
                {
                  id: 'table',
                  component: 'DataTable',
                  rowKey: 'name',
                  columns: [
                    { key: 'name', label: '서버' },
                    { key: 'status', label: '상태' }
                  ],
                  rows: path('/servers'),
                  selection: path('/selected')
                },
                { id: 'actions', component: 'Row', children: ['recheck'], justify: 'end' },
                { id: 'recheckLabel', component: 'Text', text: '다시 점검' },
                {
                  id: 'recheck',
                  component: 'Button',
                  child: 'recheckLabel',
                  variant: 'primary',
                  loading: path('/recheck/running'),
                  '@checks': [required('/selected', '서버를 골라 주세요.')],
                  action: { event: { name: 'recheck_server', context: { server: path('/selected') } } }
                }
              ]
            }
          }
        ]
      },
      {
        input:
          '(렌더러가 보낸 action) {"name": "recheck_server", "surfaceId": "inspection", "context": {"server": "batch-01"}}. 요청을 받았으니 처리 중으로 표시해 줘.',
        output: [{ version: '1.0', updateDataModel: { surfaceId: 'inspection', path: '/recheck/running', value: true } }]
      },
      {
        input: '다시 점검했더니 batch-01 은 정상이야.',
        output: [
          {
            version: '1.0',
            updateDataModel: {
              surfaceId: 'inspection',
              path: '/servers',
              value: [
                { name: 'web-01', status: '정상' },
                { name: 'web-02', status: '디스크 92%' },
                { name: 'db-01', status: '정상' },
                { name: 'batch-01', status: '정상' }
              ]
            }
          },
          { version: '1.0', updateDataModel: { surfaceId: 'inspection', path: '/summary/failed', value: 1 } },
          { version: '1.0', updateDataModel: { surfaceId: 'inspection', path: '/selected', value: '' } },
          { version: '1.0', updateDataModel: { surfaceId: 'inspection', path: '/recheck/running', value: false } }
        ]
      }
    ]
  },
  {
    title: '되돌릴 수 없는 동작',
    turns: [
      {
        input: '업로드한 파일 목록을 보여 주고, 골라서 지울 수 있게 해 줘. 파일은 survey-raw.csv(12MB), survey-clean.csv(8MB) 두 개야.',
        output: [
          {
            version: '1.0',
            createSurface: {
              surfaceId: 'files',
              catalogId: RND_CATALOG_ID,
              dataModel: {
                files: [
                  { name: 'survey-raw.csv', size: '12MB' },
                  { name: 'survey-clean.csv', size: '8MB' }
                ],
                selected: ''
              },
              components: [
                { id: 'root', component: 'Column', children: ['title', 'table', 'actions'] },
                { id: 'title', component: 'Text', text: '업로드한 파일', variant: 'title' },
                {
                  id: 'table',
                  component: 'DataTable',
                  rowKey: 'name',
                  columns: [
                    { key: 'name', label: '파일' },
                    { key: 'size', label: '크기', align: 'right' }
                  ],
                  rows: path('/files'),
                  selection: path('/selected')
                },
                { id: 'actions', component: 'Row', children: ['delete'], justify: 'end' },
                { id: 'deleteLabel', component: 'Text', text: '삭제' },
                {
                  id: 'delete',
                  component: 'Button',
                  child: 'deleteLabel',
                  variant: 'danger',
                  '@checks': [required('/selected', '파일을 골라 주세요.')],
                  confirm: {
                    title: call('formatString', { value: '${/selected} 파일을 삭제할까요?' }),
                    description: '삭제한 파일은 되살릴 수 없습니다.',
                    confirmLabel: '삭제'
                  },
                  action: { event: { name: 'delete_file', context: { file: path('/selected') } } }
                }
              ]
            }
          }
        ]
      }
    ]
  }
]
