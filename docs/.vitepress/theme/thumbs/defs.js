/**
 * All Components 카드 썸네일의 장면과 대본. 컴포넌트 하나에 하나씩 둔다.
 *
 * - state(): 장면의 처음 값. 한 바퀴가 끝나면 이 값으로 되돌린다.
 * - view(s): 320x180 무대에 그릴 내용. 실제 컴포넌트를 쓰고, 커서가 가리킬 요소에 data-t 이름을 붙인다.
 *   대화상자, 메뉴처럼 body 로 띄우는 컴포넌트는 무대 밖으로 나가므로 띄워지는 부분만 같은 토큰으로 그린다.
 * - script: 차례로 실행할 동작. ['move', t] ['click', t, (s) => {}] ['do', (s, api) => {}] ['wait', ms]
 *   ['type', 상태키, 글자] ['typeDom', t, 글자] ['hide']
 */
import { h } from 'vue'
import { Award, Bell, CalendarClock, Copy, FileText, FolderKanban, Inbox, LayoutDashboard, Pencil, SearchX, Trash2 } from '@lucide/vue'
import * as C from '../../../../components/index.js'
import { resources } from '../playground/resources.js'
import { notifications, notificationTabs } from '../playground/notifications.js'

/* v-model 연결 */
const vm = (s, key, prop = 'modelValue') => ({ [prop]: s[key], [`onUpdate:${prop}`]: (v) => (s[key] = v) })
const center = (children, cls = '') => h('div', { class: `flex h-full w-full flex-col items-center justify-center gap-3 ${cls}` }, children)
/* 띄워지는 부분(메뉴, 팝오버)을 흉내 낸 면 */
const panel = (show, children, cls = '', style) =>
  h(
    'div',
    {
      style,
      class: [
        'absolute z-[1] rounded-lg border border-border-default bg-bg-surface p-1 shadow-elevation-2 transition-[opacity,translate] duration-200',
        show ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 -translate-y-1',
        cls
      ]
    },
    children
  )
const item = (label, opts = {}) =>
  h(
    'div',
    {
      'data-t': opts.t,
      class: [
        'flex items-center gap-2 rounded-sm px-2.5 py-1.5 text-sm',
        opts.danger ? 'text-text-danger' : 'text-text-primary',
        opts.active ? 'bg-bg-surface-hover' : ''
      ]
    },
    [opts.icon ? h(opts.icon, { size: 14, 'aria-hidden': 'true' }) : null, label]
  )
/* 뒤쪽 페이지를 흉내 낸 회색 줄 */
const pageLines = () =>
  h('div', { class: 'absolute inset-0 flex flex-col gap-2 p-5' }, [
    h('div', { class: 'h-3 w-24 rounded-sm bg-bg-surface-hover' }),
    h('div', { class: 'h-2 w-48 rounded-sm bg-bg-surface-hover' }),
    h('div', { class: 'h-2 w-40 rounded-sm bg-bg-surface-hover' }),
    h('div', { class: 'mt-2 h-14 w-full rounded-md bg-bg-surface-hover' })
  ])
const scrim = (show) =>
  h('div', { class: ['absolute inset-0 bg-bg-overlay-scrim transition-opacity duration-200', show ? 'opacity-100' : 'opacity-0'] })
const fade = (show, child, cls = '') =>
  h('div', { class: ['transition-opacity duration-200', show ? 'opacity-100' : 'opacity-0', cls] }, [child])

const OPTIONS = [
  { value: 'iitp', label: 'IITP' },
  { value: 'keit', label: 'KEIT' },
  { value: 'nia', label: 'NIA' }
]

export default {
  /* ───── 동작 실행 ───── */
  AButton: {
    state: () => ({ loading: false, done: false }),
    view: (s) =>
      center([
        h('div', { class: 'flex gap-2' }, [
          h(C.AButton, { variant: 'secondary' }, () => '취소'),
          h(C.AButton, { 'data-t': 'save', loading: s.loading }, () => '저장')
        ]),
        fade(s.done, h('span', { class: 'text-sm text-text-secondary' }, '저장했습니다'))
      ]),
    script: [['click', 'save', (s) => (s.loading = true)], ['wait', 900], ['do', (s) => ((s.loading = false), (s.done = true))], ['hide']]
  },
  ACommand: {
    view: () =>
      center(
        h(C.ACommand, {
          'data-t': 'cmd',
          width: '260px',
          maxHeight: '96px',
          placeholder: '명령 검색',
          items: [{ label: '과제 등록' }, { label: '보고서 내보내기' }, { label: '사업비 조회' }, { label: '평가 일정' }]
        })
      ),
    script: [
      ['move', 'cmd'],
      ['typeDom', 'cmd', '보고'],
      ['wait', 900],
      ['typeDom', 'cmd', '']
    ],
    reset: (s, api) => api.setInput('cmd', '')
  },
  AContextMenu: {
    state: () => ({ open: false, hover: false }),
    view: (s) =>
      h('div', { class: 'relative h-full w-full p-4' }, [
        h(
          'div',
          {
            'data-t': 'area',
            class: 'flex h-full items-center justify-center rounded-md border border-dashed border-border-strong text-sm text-text-tertiary'
          },
          '여기서 오른쪽 클릭'
        ),
        panel(
          s.open,
          [
            item('열기', { icon: FileText }),
            item('이름 바꾸기', { icon: Pencil, t: 'rename', active: s.hover }),
            item('삭제', { icon: Trash2, danger: true })
          ],
          'top-16 left-36 w-36'
        )
      ]),
    script: [
      ['click', 'area', (s) => (s.open = true)],
      ['move', 'rename'],
      ['do', (s) => (s.hover = true)],
      ['click', 'rename', (s) => (s.open = false)],
      ['hide']
    ]
  },
  ADropdownMenu: {
    state: () => ({ open: false, hover: false }),
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full justify-center pt-8' }, [
        h('div', { 'data-t': 'trigger' }, [h(C.ADropdownMenu, { label: '메뉴 열기', size: 'md', sections: [[{ label: '열기' }]] })]),
        panel(
          s.open,
          [
            item('열기', { icon: FileText }),
            item('복제', { icon: Copy, t: 'dup', active: s.hover }),
            item('삭제', { icon: Trash2, danger: true })
          ],
          'top-[4.5rem] left-[6.5rem] w-36'
        )
      ]),
    script: [
      ['click', 'trigger', (s) => (s.open = true)],
      ['move', 'dup'],
      ['do', (s) => (s.hover = true)],
      ['click', 'dup', (s) => (s.open = false)],
      ['hide']
    ]
  },
  ASelectionBar: {
    state: () => ({ a: false, b: false }),
    view: (s) =>
      h('div', { class: 'relative h-full w-full px-6 pt-5' }, [
        ...['과제 계획서.pdf', '사업비 내역.xlsx', '연차 보고서.hwp'].map((name, i) =>
          h('div', { class: 'flex items-center gap-3 border-b border-border-subtle py-2 text-sm text-text-primary' }, [
            h('span', { 'data-t': `row${i}` }, [h(C.ACheckbox, { modelValue: i === 0 ? s.a : i === 1 ? s.b : false })]),
            name
          ])
        ),
        h(
          'div',
          {
            class: [
              'absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-lg border border-border-inverse bg-bg-inverse-strong py-1.5 pr-1.5 pl-3 shadow-elevation-3 transition-[opacity,translate] duration-200',
              s.a || s.b ? 'opacity-100' : 'translate-y-3 opacity-0'
            ]
          },
          [
            h('span', { class: 'text-xs font-medium text-text-inverse' }, `${(s.a ? 1 : 0) + (s.b ? 1 : 0)}건 선택됨`),
            h(C.AButton, { size: 'sm', variant: 'secondary' }, () => '내보내기')
          ]
        )
      ]),
    script: [['click', 'row0', (s) => (s.a = true)], ['click', 'row1', (s) => (s.b = true)], ['wait', 600], ['hide']]
  },

  /* ───── 값 입력 ───── */
  ACalendar: {
    state: () => ({ date: new Date(2026, 11, 8) }),
    view: (s) => center(h(C.ACalendar, { ...vm(s, 'date'), width: '230px' }), 'scale-[0.82]'),
    script: [['do', (s, api) => markDay(api, 22)], ['click', 'day', (s) => (s.date = new Date(2026, 11, 22))], ['hide']]
  },
  ADatePicker: {
    state: () => ({ open: false, date: null }),
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full justify-center pt-5' }, [
        h('div', { class: 'relative w-56 self-start' }, [
          h('div', { 'data-t': 'trigger' }, [h(C.ADatePicker, { modelValue: s.date, label: '협약 시작일', size: 'md' })]),
          panel(
            s.open,
            [
              h('div', { class: 'grid grid-cols-7 gap-0.5 p-1 text-center text-xs text-text-secondary' }, [
                ...Array.from({ length: 14 }, (_, i) =>
                  h(
                    'span',
                    {
                      'data-t': i === 9 ? 'd' : undefined,
                      class: ['rounded-sm py-1', i === 9 && s.date ? 'bg-action-primary text-text-inverse' : '']
                    },
                    String(i + 8)
                  )
                )
              ])
            ],
            'top-full left-0 mt-2 w-48'
          )
        ])
      ]),
    script: [
      ['click', 'trigger', (s) => (s.open = true)],
      ['click', 'd', (s) => (s.date = new Date(2026, 11, 17))],
      ['wait', 300],
      ['do', (s) => (s.open = false)],
      ['hide']
    ]
  },
  AFileUpload: {
    state: () => ({ files: [], drag: false }),
    view: (s) =>
      h('div', { class: 'relative h-full w-full px-6 py-4' }, [
        h('div', { 'data-t': 'drop' }, [h(C.AFileUpload, { ...vm(s, 'files'), multiple: true, label: '첨부 파일' })]),
        h(
          'div',
          {
            class: [
              'absolute flex items-center gap-1.5 rounded-md border border-border-default bg-bg-surface px-2 py-1 text-xs text-text-primary shadow-elevation-2 transition-all duration-700',
              s.drag ? 'top-14 left-28 opacity-100' : 'top-2 left-60 opacity-0'
            ]
          },
          [h(FileText, { size: 12 }), '계획서.pdf']
        )
      ]),
    script: [
      ['do', (s) => (s.drag = true)],
      ['move', 'drop', 800],
      ['click', null, (s) => ((s.drag = false), (s.files = [new File(['x'], '계획서.pdf')]))],
      ['hide']
    ]
  },
  AFormField: {
    state: () => ({ v: '', err: '' }),
    view: (s) =>
      center(
        h('div', { class: 'w-64' }, [
          h(
            C.AFormField,
            { label: '과제 번호', required: true, error: s.err, hint: 'RS-0000-00000 형식' },
            {
              default: ({ attrs }) => h(C.AInput, { ...attrs, 'data-t': 'f', modelValue: s.v, size: 'md' })
            }
          )
        ])
      ),
    script: [
      ['click', 'f'],
      ['type', 'v', 'RS-12'],
      ['do', (s) => (s.err = '형식이 맞지 않습니다')],
      ['wait', 900],
      ['type', 'v', 'RS-2026-00412', 70],
      ['do', (s) => (s.err = '')],
      ['hide']
    ]
  },
  AInput: {
    state: () => ({ v: '' }),
    view: (s) =>
      center(
        h('div', { class: 'w-60' }, [
          h(C.AInput, { 'data-t': 'f', modelValue: s.v, label: '과제명', placeholder: '과제명을 입력하세요', size: 'md' })
        ])
      ),
    script: [['click', 'f'], ['type', 'v', '공공문서 이해 모델'], ['hide']]
  },
  ALabel: {
    state: () => ({ v: '' }),
    view: (s) =>
      center(
        h('div', { class: 'flex w-56 flex-col gap-1.5' }, [
          h(C.ALabel, { required: true }, () => '연구책임자'),
          h(C.AInput, { 'data-t': 'f', modelValue: s.v, ariaLabel: '연구책임자', size: 'md' })
        ])
      ),
    script: [['click', 'f'], ['type', 'v', '김하늘'], ['hide']]
  },
  ANumberInput: {
    state: () => ({ v: 3 }),
    view: (s) => center(h('div', { class: 'w-48' }, [h(C.ANumberInput, { ...vm(s, 'v'), label: '참여 인원', unit: '명', size: 'md' })])),
    script: [
      ['do', (s, api) => tagIncrement(api)],
      ['click', 'inc', (s) => s.v++],
      ['click', 'inc', (s) => s.v++],
      ['click', 'inc', (s) => s.v++],
      ['hide']
    ]
  },
  ASlider: {
    state: () => ({ v: 20 }),
    view: (s) =>
      center(h('div', { 'data-t': 'sl', class: 'w-60' }, [h(C.ASlider, { modelValue: s.v, showValue: true, ariaLabel: '집행률' })])),
    script: [
      ['move', 'sl'],
      [
        'do',
        async (s, api) => {
          for (let v = 20; v <= 75; v += 5) {
            s.v = v
            await api.sleep(60)
          }
        }
      ],
      ['hide']
    ]
  },
  ATagInput: {
    state: () => ({ tags: ['영상'], draft: '' }),
    view: (s) => center(h('div', { 'data-t': 'f', class: 'w-64' }, [h(C.ATagInput, { modelValue: s.tags, label: '키워드', size: 'md' })])),
    script: [
      ['click', 'f'],
      [
        'do',
        async (s, api) => {
          for (const t of ['판독', '실증']) {
            await api.sleep(500)
            s.tags = [...s.tags, t]
          }
        }
      ],
      ['hide']
    ]
  },
  ATextarea: {
    state: () => ({ v: '' }),
    view: (s) => center(h('div', { class: 'w-64' }, [h(C.ATextarea, { 'data-t': 'f', modelValue: s.v, label: '연구 목표', rows: 3 })])),
    script: [['click', 'f'], ['type', 'v', '흉부 X선 판독 보조 모델을 실증 환경에서 검증한다.', 55], ['hide']]
  },

  /* ───── 선택 ───── */
  ACheckbox: {
    state: () => ({ a: false, b: false }),
    view: (s) =>
      center(
        h('div', { class: 'flex flex-col gap-3' }, [
          h('label', { 'data-t': 'a', class: 'flex items-center gap-2 text-sm text-text-primary' }, [
            h(C.ACheckbox, { modelValue: s.a }),
            '보안 서약서 확인'
          ]),
          h('label', { 'data-t': 'b', class: 'flex items-center gap-2 text-sm text-text-primary' }, [
            h(C.ACheckbox, { modelValue: s.b }),
            '개인정보 처리 동의'
          ])
        ])
      ),
    script: [['click', 'a', (s) => (s.a = true)], ['click', 'b', (s) => (s.b = true)], ['hide']]
  },
  AChoiceCard: {
    state: () => ({ v: 'a' }),
    view: (s) =>
      center(
        h('div', { class: 'w-72' }, [
          h(C.AChoiceCard, {
            modelValue: s.v,
            ariaLabel: '수행 방식',
            options: [
              { value: 'a', title: '단독 수행', description: '한 기관이 모두 맡습니다' },
              { value: 'b', title: '공동 수행', description: '여러 기관이 나눠 맡습니다' }
            ]
          })
        ])
      ),
    script: [['do', (s, api) => tagNth(api, '[role=radio]', 1, 'b')], ['click', 'b', (s) => (s.v = 'b')], ['hide']]
  },
  ACombobox: {
    state: () => ({ open: false, v: undefined }),
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full justify-center pt-8' }, [
        h('div', { 'data-t': 'trigger' }, [
          h(C.ACombobox, { modelValue: s.v, options: OPTIONS, placeholder: '전문기관 선택', width: '200px' })
        ]),
        panel(
          s.open,
          OPTIONS.map((o, i) => item(o.label, { t: `o${i}`, active: s.v === o.value })),
          'top-[4.75rem] left-[3.75rem] w-[200px]'
        )
      ]),
    script: [
      ['click', 'trigger', (s) => (s.open = true)],
      ['click', 'o1', (s) => (s.v = 'keit')],
      ['wait', 250],
      ['do', (s) => (s.open = false)],
      ['hide']
    ]
  },
  AFilterChip: {
    state: () => ({ a: true, b: false, c: false }),
    view: (s) =>
      center(
        h('div', { class: 'flex gap-2' }, [
          h('span', { 'data-t': 'a' }, [h(C.AFilterChip, { label: '진행 중', count: 7, active: s.a })]),
          h('span', { 'data-t': 'b' }, [h(C.AFilterChip, { label: '집행 지연', count: 2, active: s.b })]),
          h('span', { 'data-t': 'c' }, [h(C.AFilterChip, { label: '종료', count: 3, active: s.c })])
        ])
      ),
    script: [['click', 'b', (s) => (s.b = true)], ['click', 'a', (s) => (s.a = false)], ['click', 'c', (s) => (s.c = true)], ['hide']]
  },
  ARadioGroup: {
    state: () => ({ v: 'y1' }),
    view: (s) =>
      center(
        h(C.ARadioGroup, {
          modelValue: s.v,
          ariaLabel: '연차',
          options: [
            { value: 'y1', label: '1차년도' },
            { value: 'y2', label: '2차년도' },
            { value: 'y3', label: '3차년도' }
          ]
        })
      ),
    script: [
      ['do', (s, api) => tagNth(api, '[role=radio]', 1, 'r1')],
      ['click', 'r1', (s) => (s.v = 'y2')],
      ['do', (s, api) => tagNth(api, '[role=radio]', 2, 'r2')],
      ['click', 'r2', (s) => (s.v = 'y3')],
      ['hide']
    ]
  },
  ASegmentedControl: {
    state: () => ({ v: 'all' }),
    view: (s) =>
      center(
        h(C.ASegmentedControl, {
          modelValue: s.v,
          ariaLabel: '보기',
          options: [
            { value: 'all', label: '전체 과제' },
            { value: 'mine', label: '내 과제' },
            { value: 'done', label: '종료' }
          ]
        })
      ),
    script: [
      ['do', (s, api) => tagNth(api, 'button', 1, 's1')],
      ['click', 's1', (s) => (s.v = 'mine')],
      ['do', (s, api) => tagNth(api, 'button', 2, 's2')],
      ['click', 's2', (s) => (s.v = 'done')],
      ['hide']
    ]
  },
  ASelect: {
    state: () => ({ open: false, v: undefined }),
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full justify-center pt-4' }, [
        h('div', { class: 'relative w-56 self-start' }, [
          h('div', { 'data-t': 'trigger' }, [
            h(C.ASelect, { modelValue: s.v, options: OPTIONS, label: '전문기관', placeholder: '선택하세요', size: 'md' })
          ]),
          panel(
            s.open,
            OPTIONS.map((o, i) => item(o.label, { t: `o${i}`, active: s.v === o.value })),
            'top-full left-0 mt-2 w-full'
          )
        ])
      ]),
    script: [
      ['click', 'trigger', (s) => (s.open = true)],
      ['click', 'o2', (s) => (s.v = 'nia')],
      ['wait', 250],
      ['do', (s) => (s.open = false)],
      ['hide']
    ]
  },
  ASwitch: {
    state: () => ({ a: false, b: true }),
    view: (s) =>
      center(
        h('div', { class: 'flex w-56 flex-col gap-3' }, [
          h('div', { 'data-t': 'a', class: 'flex items-center justify-between text-sm text-text-primary' }, [
            '메일 알림',
            h(C.ASwitch, { modelValue: s.a })
          ]),
          h('div', { 'data-t': 'b', class: 'flex items-center justify-between text-sm text-text-primary' }, [
            '평가 D-7 알림',
            h(C.ASwitch, { modelValue: s.b })
          ])
        ])
      ),
    script: [['click', 'a', (s) => (s.a = true)], ['click', 'b', (s) => (s.b = false)], ['hide']]
  },
  ATreeView: {
    state: () => ({ expanded: [], sel: null }),
    view: (s) =>
      h('div', { class: 'flex h-full w-full flex-col justify-center px-8' }, [
        h(C.ATreeView, {
          expanded: s.expanded,
          modelValue: s.sel,
          ariaLabel: '과제 문서',
          items: [
            {
              id: 1,
              label: '2026년 과제',
              children: [
                { id: 11, label: '계획서' },
                { id: 12, label: '중간 보고서' }
              ]
            },
            {
              id: 2,
              label: '2025년 과제',
              children: [
                { id: 21, label: '최종 보고서' },
                { id: 22, label: '사업비 정산' }
              ]
            }
          ]
        })
      ]),
    script: [
      ['do', (s, api) => tagText(api, '2025년 과제', 'n2')],
      ['click', 'n2', (s) => (s.expanded = [2])],
      ['do', (s, api) => tagText(api, '최종 보고서', 'n21')],
      ['click', 'n21', (s) => (s.sel = 21)],
      ['hide']
    ]
  },

  /* ───── 데이터 보여 주기 ───── */
  AAccordion: {
    state: () => ({ open: 0 }),
    view: (s) =>
      h('div', { class: 'h-full w-full px-6 py-3' }, [
        h(C.AAccordion, {
          modelValue: s.open,
          items: [
            { title: '협약 변경은 어떻게 하나요?', content: '전문기관 시스템에서 변경 신청을 합니다.' },
            { title: '사업비 이월이 되나요?', content: '다음 연차로 이월할 수 있습니다.' },
            { title: '평가 일정은 어디서 보나요?', content: '과제 현황에서 확인합니다.' }
          ]
        })
      ]),
    script: [['do', (s, api) => tagNth(api, 'button', 1, 'q1')], ['click', 'q1', (s) => (s.open = 1)], ['hide']]
  },
  AAvatar: {
    state: () => ({ n: 1 }),
    view: (s) =>
      center(
        h('div', { class: 'flex items-center gap-2' }, [
          ...[
            { alt: '김하늘', initials: '하늘', src: '/avatar-sample.jpg' },
            { alt: '박서준', initials: '서준' },
            { alt: '최유진', initials: '유진' },
            { alt: '한도윤', initials: '도윤' }
          ].map((p, i) => fade(i < s.n, h(C.AAvatar, { ...p, size: 'lg' })))
        ])
      ),
    script: [
      ['wait', 400],
      ['do', (s) => (s.n = 2)],
      ['wait', 400],
      ['do', (s) => (s.n = 3)],
      ['wait', 400],
      ['do', (s) => (s.n = 4)]
    ]
  },
  /* 화면 안에 나란히 놓인 요약 칸. 집행률이 차오르고 커서가 '자세히' 를 누른다 */
  ACard: {
    state: () => ({ rates: [0, 0], hover: false }),
    view: (s) =>
      h(
        'div',
        { class: 'grid h-full w-full grid-cols-2 content-center gap-3 px-3' },
        [
          { name: '문서 이해 모델', agency: 'IITP', status: '진행 중', tone: 'info' },
          { name: '설비 이상 탐지', agency: 'KEIT', status: '집행 지연', tone: 'warning' }
        ].map((p, i) =>
          h(
            C.ACard,
            { title: p.name, width: '100%' },
            {
              default: () =>
                h('div', { class: 'flex flex-col gap-1.5' }, [
                  h('div', { class: 'flex justify-between text-xs text-text-secondary' }, [
                    h('span', '집행률'),
                    h('span', { class: 'tabular-nums' }, `${s.rates[i]}%`)
                  ]),
                  h(C.AProgress, { value: s.rates[i], ariaLabel: `${p.name} 집행률` })
                ]),
              footer: () => [
                h(C.ABadge, { tone: p.tone, size: 'sm' }, () => p.status),
                h(
                  C.AButton,
                  { variant: 'ghost', size: 'sm', 'data-t': `more${i}`, class: i === 1 && s.hover ? 'bg-bg-surface-hover' : '' },
                  () => '자세히'
                )
              ]
            }
          )
        )
      ),
    script: [
      [
        'do',
        async (s, api) => {
          for (let t = 1; t <= 12; t++) {
            s.rates = [Math.round((64 * t) / 12), Math.round((38 * t) / 12)]
            await api.sleep(50)
          }
        }
      ],
      ['move', 'more1'],
      ['do', (s) => (s.hover = true)],
      ['click', 'more1'],
      ['hide']
    ]
  },
  ACodeBlock: {
    state: () => ({ copied: false }),
    view: (s) =>
      h('div', { class: 'relative h-full w-full px-5 py-4' }, [
        h(C.ACodeBlock, { title: 'request.json', language: 'json', code: '{\n  "dataset": "air-quality",\n  "format": "csv"\n}' }),
        h('span', { 'data-t': 'copy', class: 'absolute top-6 right-7 size-5' }),
        fade(
          s.copied,
          h('span', { class: 'rounded-md bg-bg-inverse-strong px-2 py-1 text-xs text-text-inverse' }, '복사했습니다'),
          'absolute top-2 right-14'
        )
      ]),
    script: [['click', 'copy', (s) => (s.copied = true)], ['hide']]
  },
  ADataTable: {
    state: () => ({ sel: [] }),
    view: (s) =>
      h('div', { class: 'h-full w-full px-4 py-3' }, [
        h(C.ADataTable, {
          ...vm(s, 'sel'),
          multiple: true,
          density: 'compact',
          columns: [
            { key: 'name', label: '과제명', width: '2fr' },
            { key: 'agency', label: '기관' },
            { key: 'rate', label: '집행률', align: 'right' }
          ],
          rows: [
            { id: 1, name: '공공문서 이해 모델', agency: 'IITP', rate: '64%' },
            { id: 2, name: '설비 이상 탐지', agency: 'KEIT', rate: '52%' },
            { id: 3, name: '판독 보조 AI', agency: 'KHIDI', rate: '44%' }
          ]
        })
      ]),
    script: [
      ['do', (s, api) => tagNth(api, '[role=checkbox], input[type=checkbox]', 2, 'r2')],
      ['click', 'r2', (s) => (s.sel = [2])],
      ['do', (s, api) => tagNth(api, '[role=checkbox], input[type=checkbox]', 3, 'r3')],
      ['click', 'r3', (s) => (s.sel = [2, 3])],
      ['hide']
    ]
  },
  AGantt: {
    state: () => ({ today: '2025-06-01' }),
    view: (s) =>
      h('div', { class: 'h-full w-full origin-top-left scale-[0.62] px-4 py-3', style: 'width:161%' }, [
        h(C.AGantt, {
          today: s.today,
          legend: false,
          ariaLabel: '과제 일정',
          items: [
            {
              id: 1,
              label: '공공문서 이해 모델',
              start: '2025-01-01',
              end: '2028-12-31',
              milestones: [{ date: '2027-01-15', label: '단계평가' }]
            },
            { id: 2, label: '설비 이상 탐지', start: '2024-04-01', end: '2027-03-31', tone: 'warning' },
            { id: 3, label: '판독 보조 AI', start: '2025-03-01', end: '2027-12-31', tone: 'danger' }
          ]
        })
      ]),
    script: [
      [
        'do',
        async (s, api) => {
          for (const d of ['2025-10-01', '2026-03-01', '2026-08-01', '2026-12-22']) {
            await api.sleep(500)
            s.today = d
          }
        }
      ]
    ],
    rest: 1800
  },
  AMediaCard: {
    state: () => ({ saved: false }),
    view: (s) =>
      center(
        h('div', { class: 'w-60 shrink-0' }, [
          h(C.AMediaCard, { title: '색 정리부터 시작하기', meta: '가이드 · 5분', cover: 'warm', bookmarkable: true, bookmarked: s.saved })
        ]),
        'scale-70'
      ),
    script: [['do', (s, api) => tagNth(api, 'button', 0, 'bm')], ['click', 'bm', (s) => (s.saved = true)], ['hide']]
  },

  /* ───── 알림과 상태 ───── */
  AAlert: {
    state: () => ({ v: 'info' }),
    view: (s) =>
      h('div', { class: 'flex h-full w-full items-center px-6' }, [
        h('div', { class: 'w-full' }, [
          h(C.AAlert, {
            variant: s.v,
            title: {
              info: '중간 평가가 9일 남았습니다',
              success: '보고서를 제출했습니다',
              warning: '집행률이 계획보다 낮습니다',
              danger: '제출 기한이 지났습니다'
            }[s.v]
          })
        ])
      ]),
    script: [
      ['wait', 900],
      ['do', (s) => (s.v = 'success')],
      ['wait', 900],
      ['do', (s) => (s.v = 'warning')],
      ['wait', 900],
      ['do', (s) => (s.v = 'danger')]
    ]
  },
  ABadge: {
    state: () => ({ i: 0 }),
    view: (s) => {
      const list = [
        ['진행 중', 'default'],
        ['집행 지연', 'warning'],
        ['점검 필요', 'danger'],
        ['완료', 'success']
      ]
      return center(
        h(
          'div',
          { class: 'flex gap-2' },
          list.slice(0, s.i + 1).map(([t, tone]) => h(C.ABadge, { tone }, () => t))
        )
      )
    },
    script: [
      ['wait', 500],
      ['do', (s) => (s.i = 1)],
      ['wait', 500],
      ['do', (s) => (s.i = 2)],
      ['wait', 500],
      ['do', (s) => (s.i = 3)]
    ]
  },
  AEmptyState: {
    state: () => ({ cleared: false }),
    view: (s) =>
      center(
        s.cleared
          ? h(
              'div',
              { class: 'flex w-56 flex-col gap-2' },
              [1, 2, 3].map((i) => h('div', { class: 'h-6 rounded-md bg-bg-surface-hover' }))
            )
          : h(
              C.AEmptyState,
              { icon: SearchX, title: '조건에 맞는 과제가 없습니다', size: 'md' },
              { default: () => h(C.AButton, { variant: 'secondary', size: 'sm', 'data-t': 'clear' }, () => '조건 모두 해제') }
            ),
        'scale-[0.78]'
      ),
    script: [['wait', 500], ['click', 'clear', (s) => (s.cleared = true)], ['hide']]
  },
  AProgress: {
    state: () => ({ v: 0 }),
    view: (s) =>
      center(
        h('div', { class: 'flex w-60 flex-col gap-2' }, [
          h('div', { class: 'flex justify-between text-sm text-text-secondary' }, [
            '업로드 중',
            h('span', { class: 'tabular-nums' }, `${s.v}%`)
          ]),
          h(C.AProgress, { value: s.v, tone: s.v === 100 ? 'success' : 'primary', ariaLabel: '업로드' })
        ])
      ),
    script: [
      [
        'do',
        async (s, api) => {
          for (let v = 0; v <= 100; v += 5) {
            s.v = v
            await api.sleep(70)
          }
        }
      ]
    ]
  },
  ASkeleton: {
    state: () => ({ loaded: false }),
    view: (s) =>
      center(
        h('div', { class: 'flex w-60 items-center gap-3' }, [
          s.loaded
            ? h(C.AAvatar, { alt: '김하늘', initials: '하늘', size: 'lg' })
            : h(C.ASkeleton, { variant: 'circle', width: '40px', height: '40px' }),
          h(
            'div',
            { class: 'flex flex-1 flex-col gap-1.5' },
            s.loaded
              ? [
                  h('span', { class: 'text-sm font-semibold text-text-primary' }, '김하늘'),
                  h('span', { class: 'text-xs text-text-secondary' }, '연구책임자, IITP')
                ]
              : [h(C.ASkeleton, { width: '60%' }), h(C.ASkeleton, { width: '85%' })]
          )
        ])
      ),
    script: [
      ['wait', 1400],
      ['do', (s) => (s.loaded = true)]
    ]
  },
  ASpinner: {
    state: () => ({ done: false }),
    view: (s) =>
      center(
        s.done
          ? h('span', { class: 'text-sm text-text-secondary' }, '불러왔습니다')
          : h(C.ASpinner, { size: 'md', label: '불러오는 중', showLabel: true })
      ),
    script: [
      ['wait', 1600],
      ['do', (s) => (s.done = true)]
    ]
  },
  AToast: {
    state: () => ({ show: false }),
    view: (s) =>
      h('div', { class: 'relative h-full w-full' }, [
        h('div', { class: 'absolute top-6 left-6' }, [h(C.AButton, { 'data-t': 'b', variant: 'secondary', size: 'sm' }, () => '업로드')]),
        h(
          'div',
          {
            class: [
              'absolute right-4 bottom-4 w-60 transition-[opacity,translate] duration-300',
              s.show ? 'opacity-100' : 'translate-y-4 opacity-0'
            ]
          },
          [h(C.AToast, { title: '업로드했습니다', description: '파일 3개', variant: 'success', width: '240px' })]
        )
      ]),
    script: [['click', 'b', (s) => (s.show = true)], ['hide'], ['wait', 1200], ['do', (s) => (s.show = false)]]
  },

  /* ───── 겹쳐 띄우기 ───── */
  AAlertDialog: {
    state: () => ({ open: false }),
    view: (s) =>
      h('div', { class: 'relative h-full w-full' }, [
        pageLines(),
        h('div', { class: 'absolute top-4 right-4' }, [h(C.AButton, { 'data-t': 'del', variant: 'danger', size: 'sm' }, () => '삭제')]),
        scrim(s.open),
        fade(
          s.open,
          h('div', { class: 'w-56 rounded-lg bg-bg-surface p-4 shadow-elevation-3' }, [
            h('p', { class: 'm-0 text-sm font-semibold text-text-primary' }, '과제를 삭제할까요?'),
            h('p', { class: 'm-0 mt-1 text-xs text-text-secondary' }, '삭제하면 되돌릴 수 없습니다.'),
            h('div', { class: 'mt-3 flex justify-end gap-1.5' }, [
              h(C.AButton, { size: 'sm', variant: 'secondary', 'data-t': 'cancel' }, () => '취소'),
              h(C.AButton, { size: 'sm', variant: 'danger' }, () => '삭제')
            ])
          ]),
          'absolute inset-0 flex items-center justify-center'
        )
      ]),
    script: [['click', 'del', (s) => (s.open = true)], ['click', 'cancel', (s) => (s.open = false)], ['hide']]
  },
  ADialog: {
    state: () => ({ open: false }),
    view: (s) =>
      h('div', { class: 'relative h-full w-full' }, [
        pageLines(),
        h('div', { class: 'absolute top-4 right-4' }, [h(C.AButton, { 'data-t': 'open', size: 'sm' }, () => '과제 등록')]),
        scrim(s.open),
        fade(
          s.open,
          h('div', { class: 'w-60 rounded-lg bg-bg-surface p-4 shadow-elevation-3' }, [
            h('p', { class: 'm-0 text-sm font-semibold text-text-primary' }, '과제 등록'),
            h('div', { class: 'mt-2 h-7 rounded-md border border-border-default' }),
            h('div', { class: 'mt-3 flex justify-end gap-1.5' }, [
              h(C.AButton, { size: 'sm', variant: 'secondary' }, () => '취소'),
              h(C.AButton, { size: 'sm', 'data-t': 'ok' }, () => '등록')
            ])
          ]),
          'absolute inset-0 flex items-center justify-center'
        )
      ]),
    script: [['click', 'open', (s) => (s.open = true)], ['click', 'ok', (s) => (s.open = false)], ['hide']]
  },
  AHoverCard: {
    state: () => ({ open: false }),
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full justify-center pt-8 text-sm text-text-secondary' }, [
        h('span', { class: 'relative self-start' }, [
          '담당자 ',
          h('a', { 'data-t': 'name', class: 'font-medium text-link underline' }, '@김하늘'),
          ' 에게 문의',
          panel(
            s.open,
            [
              h('div', { class: 'flex items-center gap-2.5 p-2' }, [
                h(C.AAvatar, { alt: '김하늘', initials: '하늘', src: '/avatar-sample.jpg', size: 'md' }),
                h('div', { class: 'flex flex-col' }, [
                  h('span', { class: 'text-sm font-semibold text-text-primary' }, '김하늘'),
                  h('span', { class: 'text-xs text-text-secondary' }, '연구책임자, IITP')
                ])
              ])
            ],
            'top-full left-1/2 mt-2 w-48 -translate-x-1/2'
          )
        ])
      ]),
    script: [['move', 'name'], ['do', (s) => (s.open = true)], ['wait', 1400], ['do', (s) => (s.open = false)], ['hide']]
  },
  APopover: {
    state: () => ({ open: false }),
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full justify-center pt-6' }, [
        h('div', { class: 'relative self-start' }, [
          h(C.AButton, { 'data-t': 'b', variant: 'secondary', size: 'md' }, () => '필터'),
          panel(
            s.open,
            [
              h('div', { class: 'flex flex-col gap-2 p-2.5 text-sm text-text-primary' }, [
                h('span', { class: 'font-semibold' }, '상태'),
                h('label', { class: 'flex items-center gap-2' }, [h(C.ACheckbox, { modelValue: true }), '진행 중']),
                h('label', { class: 'flex items-center gap-2' }, [h(C.ACheckbox, { modelValue: false }), '종료'])
              ])
            ],
            'top-full left-1/2 mt-2 w-40 -translate-x-1/2'
          )
        ])
      ]),
    script: [['click', 'b', (s) => (s.open = true)], ['wait', 1400], ['click', 'b', (s) => (s.open = false)], ['hide']]
  },
  ASheet: {
    state: () => ({ open: false }),
    view: (s) =>
      h('div', { class: 'relative h-full w-full overflow-hidden' }, [
        pageLines(),
        h('div', { class: 'absolute top-4 left-5' }, [
          h(C.AButton, { 'data-t': 'open', size: 'sm', variant: 'secondary' }, () => '상세 보기')
        ]),
        scrim(s.open),
        h(
          'div',
          {
            class: [
              'absolute top-0 right-0 flex h-full w-36 flex-col gap-2 bg-bg-surface p-3 shadow-elevation-3 transition-transform duration-300',
              s.open ? 'translate-x-0' : 'translate-x-full'
            ]
          },
          [
            h('span', { class: 'text-sm font-semibold text-text-primary' }, '과제 상세'),
            h('div', { class: 'h-2 w-24 rounded-sm bg-bg-surface-hover' }),
            h('div', { class: 'h-2 w-20 rounded-sm bg-bg-surface-hover' }),
            h('div', { class: 'h-2 w-28 rounded-sm bg-bg-surface-hover' })
          ]
        )
      ]),
    script: [['click', 'open', (s) => (s.open = true)], ['wait', 1400], ['do', (s) => (s.open = false)], ['hide']]
  },
  ATooltip: {
    state: () => ({ open: false }),
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full items-center justify-center' }, [
        h(C.AButton, { 'data-t': 'b', variant: 'secondary', size: 'md', iconOnly: true, ariaLabel: '알림' }, () => h(Bell, { size: 18 })),
        fade(
          s.open,
          h('span', { class: 'rounded-md bg-bg-inverse-strong px-2 py-1 text-xs text-text-inverse' }, '읽지 않은 알림 3개'),
          'absolute top-12'
        )
      ]),
    script: [['move', 'b'], ['do', (s) => (s.open = true)], ['wait', 1400], ['do', (s) => (s.open = false)], ['hide']]
  },

  /* ───── 이동과 전환 ───── */
  ABreadcrumb: {
    state: () => ({ n: 2 }),
    view: (s) =>
      center(
        h(C.ABreadcrumb, {
          items: [
            { label: '홈', href: '#' },
            { label: '과제 관리', href: '#' },
            { label: '과제 목록', href: '#' },
            { label: '판독 보조 AI' }
          ].slice(0, s.n + 1)
        })
      ),
    script: [
      ['wait', 700],
      ['do', (s) => (s.n = 3)],
      ['wait', 800],
      ['do', (s, api) => tagText(api, '과제 관리', 'c1')],
      ['click', 'c1', (s) => (s.n = 1)],
      ['hide']
    ]
  },
  ALineTabs: {
    state: () => ({ v: 'overview' }),
    view: (s) =>
      h('div', { class: 'flex h-full w-full flex-col justify-center px-6' }, [
        h(C.ALineTabs, {
          modelValue: s.v,
          ariaLabel: '과제 정보',
          tabs: [
            { label: '개요', value: 'overview' },
            { label: '참여 인력', value: 'members' },
            { label: '변경 이력', value: 'history' }
          ]
        }),
        h('div', { class: 'mt-3 flex flex-col gap-1.5' }, [
          h('div', { class: 'h-2 w-48 rounded-sm bg-bg-surface-hover' }),
          h('div', { class: ['h-2 rounded-sm bg-bg-surface-hover', s.v === 'overview' ? 'w-40' : s.v === 'members' ? 'w-28' : 'w-52'] })
        ])
      ]),
    script: [
      ['do', (s, api) => tagNth(api, '[role=tab]', 1, 't1')],
      ['click', 't1', (s) => (s.v = 'members')],
      ['do', (s, api) => tagNth(api, '[role=tab]', 2, 't2')],
      ['click', 't2', (s) => (s.v = 'history')],
      ['hide']
    ]
  },
  AMenubar: {
    state: () => ({ v: 'file' }),
    view: (s) =>
      center(
        h(C.AMenubar, {
          modelValue: s.v,
          ariaLabel: '보기 전환',
          items: [
            { label: '파일', value: 'file' },
            { label: '편집', value: 'edit' },
            { label: '보기', value: 'view' }
          ]
        })
      ),
    script: [
      ['do', (s, api) => tagNth(api, 'button', 1, 'm1')],
      ['click', 'm1', (s) => (s.v = 'edit')],
      ['do', (s, api) => tagNth(api, 'button', 2, 'm2')],
      ['click', 'm2', (s) => (s.v = 'view')],
      ['hide']
    ]
  },
  ANavigationMenu: {
    state: () => ({ v: null, open: false, at: null }),
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full justify-center pt-6' }, [
        h(C.ANavigationMenu, {
          modelValue: s.v,
          ariaLabel: '주 메뉴',
          items: [
            { label: '과제 현황', value: 'dashboard' },
            { label: '성과 관리', value: 'out', children: [{ label: '논문', value: 'paper' }] },
            { label: '평가 일정', value: 'reviews' }
          ]
        }),
        /* 하위 메뉴는 누른 버튼의 왼쪽 아래에 붙인다. 버튼 위치는 그린 뒤에 재서 at 에 넣는다 */
        panel(
          s.open,
          [item('논문', { t: 'paper' }), item('특허'), item('SW 등록')],
          'w-32',
          s.at && { left: `${s.at.x}px`, top: `${s.at.y + s.at.h + 4}px` }
        )
      ]),
    script: [
      [
        'do',
        (s, api) => {
          const button = [...api.stageEl().querySelectorAll('button')].find((b) => b.textContent.includes('성과 관리'))
          button?.setAttribute('data-t', 'n1')
          s.at = api.box('n1')
        }
      ],
      ['click', 'n1', (s) => ((s.v = 'paper'), (s.open = true))],
      ['click', 'paper', (s) => (s.open = false)],
      ['hide']
    ]
  },
  APagination: {
    state: () => ({ page: 1 }),
    view: (s) => center(h('div', { class: 'w-100 shrink-0 scale-75' }, [h(C.APagination, { page: s.page, pageCount: 5 })])),
    script: [
      ['do', (s, api) => tagText(api, '다음', 'next')],
      ['click', 'next', (s) => s.page++],
      ['click', 'next', (s) => s.page++],
      ['click', 'next', (s) => s.page++],
      ['hide']
    ]
  },
  ASideNav: {
    state: () => ({ v: 'dashboard' }),
    /* 사이드바는 키가 커서 절반으로 줄여 왼쪽에 세우고, 오른쪽은 본문을 흉내 낸 회색 줄로 채운다 */
    view: (s) =>
      h('div', { class: 'relative flex h-full w-full' }, [
        h('div', { class: 'flex shrink-0 origin-top-left scale-50', style: 'height:360px;width:240px;margin-right:-120px' }, [
          h(C.ASideNav, {
            ...vm(s, 'v'),
            title: '과제 관리',
            ariaLabel: '주 메뉴',
            items: [
              {
                group: '과제',
                items: [
                  { value: 'dashboard', label: '과제 현황', icon: LayoutDashboard },
                  { value: 'projects', label: '과제 목록', icon: FolderKanban, count: 12 },
                  {
                    value: 'outputs',
                    label: '성과 관리',
                    icon: Award,
                    children: [
                      { value: 'papers', label: '논문' },
                      { value: 'patents', label: '특허' }
                    ]
                  },
                  { value: 'reviews', label: '평가 일정', icon: CalendarClock, badge: 'D-3' }
                ]
              }
            ]
          })
        ]),
        h('div', { class: 'relative flex-1' }, [pageLines()])
      ]),
    script: [
      ['do', (s, api) => tagText(api, '과제 목록', 'n1')],
      ['click', 'n1', (s) => (s.v = 'projects')],
      ['do', (s, api) => tagText(api, '성과 관리', 'n2')],
      /* 하위 메뉴는 컴포넌트가 스스로 펼치므로 실제로 눌러 준다 */
      ['click', 'n2', (s, api) => api.el('n2')?.closest('button, a')?.click()],
      ['wait', 200],
      ['do', (s, api) => tagText(api, '논문', 'n3')],
      ['click', 'n3', (s) => (s.v = 'papers')],
      ['hide']
    ]
  },
  AResourceList: {
    state: () => ({ view: 'grid' }),
    view: (s) =>
      h('div', { class: 'h-full origin-top-left scale-[0.55] px-6 py-4', style: 'width:182%' }, [
        h('div', { class: 'flex flex-col gap-3' }, [
          h('div', { class: 'flex justify-end' }, [
            h(C.ASegmentedControl, {
              ...vm(s, 'view'),
              ariaLabel: '보기 방식',
              options: [
                { value: 'grid', label: '카드' },
                { value: 'list', label: '목록' }
              ]
            })
          ]),
          h(C.AResourceList, { items: resources.slice(0, 2), view: s.view, columns: 2, ariaLabel: '데이터 자원' })
        ])
      ]),
    script: [
      ['wait', 600],
      ['do', (s, api) => tagText(api, '목록', 'list')],
      ['click', 'list', (s) => (s.view = 'list')],
      ['wait', 900],
      ['do', (s, api) => tagText(api, '카드', 'grid')],
      ['click', 'grid', (s) => (s.view = 'grid')],
      ['hide']
    ],
    rest: 1200
  },
  ANotificationList: {
    state: () => ({ items: notifications.map((n) => ({ ...n })), tab: 'mine' }),
    /* 팝오버 패널 하나를 절반 크기로 가운데에 둔다 */
    view: (s) =>
      h('div', { class: 'flex h-full w-full justify-center bg-bg-canvas' }, [
        h(
          'div',
          {
            class:
              'shrink-0 origin-top scale-50 flex flex-col rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-hidden',
            style: 'width:440px;height:360px;margin-top:6px'
          },
          [
            h(C.ANotificationList, {
              ...vm(s, 'tab', 'tab'),
              items: s.items,
              tabs: notificationTabs,
              onReadAll: () => s.items.forEach((n) => (n.unread = false))
            })
          ]
        )
      ]),
    script: [
      ['do', (s, api) => tagNth(api, 'li button', 0, 'n1')],
      ['click', 'n1', (s) => (s.items[0].unread = false)],
      ['do', (s, api) => tagText(api, '관찰 중인 과제', 'tab2')],
      ['click', 'tab2', (s) => (s.tab = 'watch')],
      ['do', (s, api) => tagText(api, '모두 읽음', 'all')],
      ['click', 'all', (s) => s.items.forEach((n) => (n.unread = false))],
      ['hide']
    ],
    rest: 1200
  },
  ADescriptionList: {
    state: () => ({ cols: 1 }),
    view: (s) =>
      h('div', { class: 'h-full origin-top-left scale-[0.7] px-6 py-5', style: 'width:143%' }, [
        h(C.ADescriptionList, {
          columns: s.cols,
          items: [
            { label: '과제명', value: '공공문서 이해 모델' },
            { label: '전문기관', value: 'IITP' },
            { label: '수행 기간', value: '2025.01 ~ 2028.12' },
            { label: '연구책임자', value: '김하늘' }
          ]
        })
      ]),
    script: [
      ['wait', 900],
      ['do', (s) => (s.cols = 2)],
      ['wait', 1200],
      ['do', (s) => (s.cols = 1)]
    ]
  },
  AStepper: {
    state: () => ({ c: 0 }),
    view: (s) =>
      h('div', { class: 'flex h-full w-full items-center px-5' }, [
        h('div', { class: 'w-full' }, [
          h(C.AStepper, { current: s.c, steps: [{ label: '기본 정보' }, { label: '참여 기관' }, { label: '사업비' }, { label: '제출' }] })
        ])
      ]),
    script: [
      ['wait', 700],
      ['do', (s) => (s.c = 1)],
      ['wait', 700],
      ['do', (s) => (s.c = 2)],
      ['wait', 700],
      ['do', (s) => (s.c = 3)]
    ]
  }
}

/* 컴포넌트 안쪽 요소에는 data-t 를 직접 못 붙이므로, 그린 뒤 n 번째 요소에 이름을 붙인다 */
function tagNth(api, selector, n, name) {
  api.stageEl()?.querySelectorAll(selector)[n]?.setAttribute('data-t', name)
}
/* 글자가 정확히 같은 가장 안쪽 요소에 이름을 붙인다 */
function tagText(api, text, name) {
  const all = [...(api.stageEl()?.querySelectorAll('a, button, span, li, div, [role=treeitem]') ?? [])]
  all
    .reverse()
    .find((e) => e.textContent.trim() === text)
    ?.setAttribute('data-t', name)
}
function markDay(api, day) {
  const all = [...(api.stageEl()?.querySelectorAll('button') ?? [])]
  all.find((b) => b.textContent.trim() === String(day))?.setAttribute('data-t', 'day')
}
/* 숫자 입력의 증가 버튼. aria-label 로 찾는다 */
function tagIncrement(api) {
  const buttons = [...(api.stageEl()?.querySelectorAll('button') ?? [])]
  ;(buttons.find((b) => /증가|올리|늘리/.test(b.getAttribute('aria-label') ?? '')) ?? buttons[0])?.setAttribute('data-t', 'inc')
}
