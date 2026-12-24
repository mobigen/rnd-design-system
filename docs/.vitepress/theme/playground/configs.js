/**
 * State 절에 쓰는 컴포넌트별 옵션 정의.
 *
 * component  그릴 컴포넌트
 * slot       기본 슬롯에 넣을 글자 (있으면 "내용" 입력이 옵션 패널에 생긴다)
 * model      v-model 초기값 (있으면 값이 미리보기와 연결된다)
 * fixed      항상 넘기는 props (옵션 패널에는 나오지 않는다)
 * fixedCode  fixed 를 코드에 표시할 때 쓰는 문자열
 * width      미리보기에서 컴포넌트를 감싸는 폭 클래스
 * models     v-model 이 여러 개일 때 { 이름: 초기값 } (예: { page: 1, perPage: 10 })
 * slots      { 슬롯 이름: (슬롯 props, { values, models }) => vnode } — 글자가 아닌 내용을 넣을 때.
 *            옵션에 따라 슬롯 구성이 달라지면 (values) => 객체 로 적는다
 * slotCode   slots 를 코드에 표시할 때 쓰는 문자열
 * trigger    열어야 보이는 컴포넌트용. 이 글자의 버튼이 미리보기에 생기고 누르면 modelValue 가 true 가 된다
 * note       미리보기 영역에 함께 보여줄 안내 문구
 * on         { 이벤트 이름: ({ values, models }, ...인자) => {} }
 * controls   [{ prop, type: 'radio' | 'select' | 'switch' | 'text' | 'number', options, default, min, max }]
 *            virtual: true 면 prop 으로 넘기지 않는 옵션(슬롯 내용 등)이고, label 로 패널에 보일 이름을 바꾼다
 * props      (values) => 옵션 값에서 계산해 넘기는 props
 * propsCode  (values) => props 를 코드에 표시할 때 쓰는 속성 문자열 배열
 * slotCode   문자열 또는 (values) => 문자열
 * gallery    State 절 "전체 보기" 탭에 그릴 절 배열. 없으면 탭 없이 옵션만 보인다
 *            [{ title, cols, rows, slotFrom }]  rows 하나가 한 줄이 되고 줄 안에 cols 를 나란히 놓는다
 *            cols, rows: 옵션 이름이면 그 옵션 값을 모두 펼치고, 배열이면 [{ label, values, models }] 를 그대로 쓴다
 *            slotFrom: 그 옵션 값을 기본 슬롯 글자로 쓴다
 */
import { h } from 'vue'
import {
  Award,
  CalendarClock,
  CircleHelp,
  Cloud,
  Copy,
  CreditCard,
  Ellipsis,
  FileText,
  FolderKanban,
  Layers,
  LayoutDashboard,
  LogOut,
  Pencil,
  Plus,
  Search,
  SearchX,
  Settings,
  Trash2,
  User,
  Users
} from '@lucide/vue'
import avatarSample from '../assets/avatar-sample.jpg'
import AButton from '../../../../components/AButton.vue'
import ABadge from '../../../../components/ABadge.vue'
import AInput from '../../../../components/AInput.vue'
import ATextarea from '../../../../components/ATextarea.vue'
import ASelect from '../../../../components/ASelect.vue'
import ACombobox from '../../../../components/ACombobox.vue'
import ACheckbox from '../../../../components/ACheckbox.vue'
import ASwitch from '../../../../components/ASwitch.vue'
import ARadioGroup from '../../../../components/ARadioGroup.vue'
import AChoiceCard from '../../../../components/AChoiceCard.vue'
import ASegmentedControl from '../../../../components/ASegmentedControl.vue'
import AFilterChip from '../../../../components/AFilterChip.vue'
import ASlider from '../../../../components/ASlider.vue'
import AAlert from '../../../../components/AAlert.vue'
import AToast from '../../../../components/AToast.vue'
import AAvatar from '../../../../components/AAvatar.vue'
import AProgress from '../../../../components/AProgress.vue'
import AEmptyState from '../../../../components/AEmptyState.vue'
import ACard from '../../../../components/ACard.vue'
import ALabel from '../../../../components/ALabel.vue'
import AAccordion from '../../../../components/AAccordion.vue'
import AAlertDialog from '../../../../components/AAlertDialog.vue'
import ACalendar from '../../../../components/ACalendar.vue'
import ACommand from '../../../../components/ACommand.vue'
import AContextMenu from '../../../../components/AContextMenu.vue'
import ADescriptionList from '../../../../components/ADescriptionList.vue'
import ADataTable from '../../../../components/ADataTable.vue'
import ADialog from '../../../../components/ADialog.vue'
import ADropdownMenu from '../../../../components/ADropdownMenu.vue'
import AGantt from '../../../../components/AGantt.vue'
import AHoverCard from '../../../../components/AHoverCard.vue'
import ALineTabs from '../../../../components/ALineTabs.vue'
import AMediaCard from '../../../../components/AMediaCard.vue'
import AMenubar from '../../../../components/AMenubar.vue'
import ANavigationMenu from '../../../../components/ANavigationMenu.vue'
import APagination from '../../../../components/APagination.vue'
import APopover from '../../../../components/APopover.vue'
import ASelectionBar from '../../../../components/ASelectionBar.vue'
import ATooltip from '../../../../components/ATooltip.vue'
import ABreadcrumb from '../../../../components/ABreadcrumb.vue'
import ADatePicker from '../../../../components/ADatePicker.vue'
import AFileUpload from '../../../../components/AFileUpload.vue'
import AFormField from '../../../../components/AFormField.vue'
import ASheet from '../../../../components/ASheet.vue'
import ASkeleton from '../../../../components/ASkeleton.vue'
import ASpinner from '../../../../components/ASpinner.vue'
import ACodeBlock from '../../../../components/ACodeBlock.vue'
import ANumberInput from '../../../../components/ANumberInput.vue'
import AStepper from '../../../../components/AStepper.vue'
import ATagInput from '../../../../components/ATagInput.vue'
import ATreeView from '../../../../components/ATreeView.vue'
import ASideNav from '../../../../components/ASideNav.vue'
import AResourceList from '../../../../components/AResourceList.vue'
import ANotificationList from '../../../../components/ANotificationList.vue'
import { notifications, notificationTabs } from './notifications.js'
import { resources } from './resources.js'

/* 아이콘만 있는 xl 버튼은 20px, 그 밖에는 16px 아이콘을 쓴다 */
const buttonIconSize = (v) => (v.icon === '아이콘만' && v.size === 'xl' ? 20 : 16)
const PLACEMENTS = ['top', 'bottom', 'top-start', 'top-end', 'bottom-start', 'bottom-end']
const menuItems = [
  { label: '열기', kbd: '⌘O', icon: FileText },
  { label: '이름 바꾸기', icon: Pencil },
  { label: '복제', disabled: true, icon: Copy },
  { divider: true },
  { label: '삭제', icon: Trash2 }
]
/* 옵션 패널은 종류가 다른 세 항목만 보여 준다 */
const resourceItems = resources.slice(0, 3)
const resourceMenu = [
  [
    { label: '편집', icon: Pencil },
    { label: '복제', icon: Copy }
  ],
  [{ label: '삭제', icon: Trash2 }]
]

const dropdownSections = [
  [
    { label: '프로필', kbd: '⇧⌘P', icon: User },
    { label: '결제', kbd: '⌘B', icon: CreditCard }
  ],
  [
    { label: '팀', icon: Users },
    { label: 'API', disabled: true, icon: Cloud }
  ],
  [{ label: '로그아웃', icon: LogOut }]
]
const commandItems = [
  { label: '캘린더', hint: '⌘K', icon: FileText },
  { label: '검색', icon: Search },
  { label: '계산기', disabled: true, icon: Copy },
  { label: '설정', icon: Settings },
  { label: '프로필', icon: User }
]
/* "아이콘" 옵션이 꺼져 있으면 항목에서 icon 을 뺀다 */
const noIcon = (item) => {
  const { icon, ...rest } = item
  return rest
}
const ICONS = { prop: 'icons', label: '아이콘', type: 'switch', virtual: true, default: false }
const LIMIT = { prop: 'limit', label: '글자 수 제한', type: 'radio', virtual: true, options: ['없음', '6', '20'], default: '없음' }
const limitProps = (v) => (v.limit === '없음' ? {} : { maxlength: v.limit })
const limitCode = (v) => (v.limit === '없음' ? [] : [`maxlength="${v.limit}"`])
const cities = Array.from({ length: 40 }, (_, i) => `도시 ${i + 1}`)
const tableRows = [
  { id: 1, name: '분기 보고서', type: 'PDF', size: '1.2MB' },
  { id: 2, name: '회의록', type: 'DOCX', size: '340KB' },
  { id: 3, name: '예산안', type: 'XLSX', size: '88KB' }
]
const navItems = [
  { label: '대시보드', value: 'dashboard' },
  { label: '데이터 검색', value: 'data' },
  { label: '관리', value: 'admin', disabled: true }
]
const text = (cls, content) => h('span', { class: cls }, content)

const SIZES = ['sm', 'md', 'lg', 'xl']
/* 전체 보기에서 한 옵션의 값 일부만 펼칠 때 */
const pick = (prop, list) => list.map((o) => ({ label: String(o), values: { [prop]: o } }))
/* 전체 보기의 상태 한 줄(또는 한 칸) */
const state = (label, values = {}, models) => ({ label, values, models })
const TONES = ['neutral', 'primary', 'blue', 'indigo', 'purple', 'pink', 'orange', 'yellow', 'lime', 'teal', 'brown']
const fruits = ['사과', '바나나', '체리', '포도', '복숭아'].map((f) => ({
  value: f,
  label: f === '포도' ? '포도 (선택 불가)' : f,
  disabled: f === '포도'
}))
/* AChoiceCard 는 label 이 아니라 title·description 을 읽는다 */
const planCards = [
  { value: 'basic', title: '기본', description: '개인 작업에 맞는 구성' },
  { value: 'team', title: '팀', description: '구성원 10명까지 공유' },
  { value: 'enterprise', title: '기업', description: '권한 관리와 감사 기록 포함' }
]
const plans = [
  { value: 'basic', label: '기본' },
  { value: 'pro', label: '프로' },
  { value: 'team', label: '팀' }
]

const field = [
  { prop: 'label', type: 'text', default: '', initial: '이름' },
  { prop: 'placeholder', type: 'text', default: '', initial: '입력하세요' },
  { prop: 'hint', type: 'text', default: '' },
  { prop: 'error', type: 'text', default: '' },
  { prop: 'required', type: 'switch', default: false },
  { prop: 'disabled', type: 'switch', default: false }
]

export default {
  AButton: {
    component: AButton,
    props: (v) => (v.icon === '아이콘만' ? { iconOnly: true, 'aria-label': v.label } : {}),
    propsCode: (v) => (v.icon === '아이콘만' ? ['icon-only', `aria-label="${v.label}"`] : []),
    slots: {
      default: (_, { values: v }) => {
        const icon = h(Plus, { 'aria-hidden': 'true', size: buttonIconSize(v), strokeWidth: 2 })
        if (v.icon === '아이콘만') return icon
        if (v.icon === '왼쪽') return [icon, v.label]
        if (v.icon === '오른쪽') return [v.label, icon]
        return v.label
      }
    },
    slotCode: (v) => {
      const icon = `  <Plus aria-hidden="true" :size="${buttonIconSize(v)}" />`
      if (v.icon === '아이콘만') return icon
      if (v.icon === '왼쪽') return `${icon}\n  ${v.label}`
      if (v.icon === '오른쪽') return `  ${v.label}\n${icon}`
      return `  ${v.label}`
    },
    gallery: [
      { title: '종류와 크기', cols: 'variant', rows: 'size' },
      { title: '상태', cols: 'variant', rows: [state('기본'), state('비활성', { disabled: true }), state('로딩', { loading: true })] },
      {
        title: '아이콘',
        cols: 'variant',
        rows: [state('왼쪽', { icon: '왼쪽' }), state('오른쪽', { icon: '오른쪽' }), state('아이콘만', { icon: '아이콘만' })]
      }
    ],
    controls: [
      { prop: 'label', label: '내용', type: 'text', virtual: true, default: '추가' },
      { prop: 'icon', label: '아이콘', type: 'radio', virtual: true, options: ['없음', '왼쪽', '오른쪽', '아이콘만'], default: '없음' },
      { prop: 'variant', type: 'radio', options: ['primary', 'outline', 'secondary', 'danger', 'ghost'], default: 'primary' },
      { prop: 'size', type: 'radio', options: SIZES, default: 'xl' },
      { prop: 'disabled', type: 'switch', default: false },
      { prop: 'loading', type: 'switch', default: false }
    ]
  },
  ABadge: {
    component: ABadge,
    slot: '배지',
    gallery: [
      {
        title: '상태 색',
        cols: pick('tone', ['default', 'success', 'danger', 'warning', 'info']),
        rows: 'size',
        slotFrom: 'tone'
      },
      { title: '분류 색', cols: pick('tone', TONES), rows: 'size', slotFrom: 'tone' }
    ],
    controls: [
      { prop: 'tone', type: 'select', options: ['default', 'success', 'danger', 'warning', 'info', ...TONES], default: 'default' },
      { prop: 'size', type: 'radio', options: ['sm', 'md'], default: 'md' }
    ]
  },
  AInput: {
    component: AInput,
    model: '',
    width: 'w-64',
    props: limitProps,
    propsCode: limitCode,
    gallery: [
      {
        title: '상태',
        cols: [
          state('기본'),
          state('입력됨', {}, { modelValue: '홍길동' }),
          state('힌트', { hint: '2자 이상 입력하세요' }),
          state('오류', { error: '이름을 입력하세요' }),
          state('필수', { required: true }),
          state('비활성', { disabled: true }, { modelValue: '홍길동' })
        ]
      },
      { title: '크기', cols: 'size' },
      {
        title: '모양',
        cols: [
          state('outline', { placeholder: '검색어를 입력하세요', search: true }),
          state('filled', { placeholder: '검색어를 입력하세요', search: true, variant: 'filled' })
        ]
      }
    ],
    controls: [
      { prop: 'variant', type: 'radio', options: ['outline', 'filled'], default: 'outline' },
      { prop: 'size', type: 'radio', options: SIZES, default: 'xl' },
      { prop: 'search', type: 'switch', default: false },
      { prop: 'clearable', type: 'switch', default: false },
      ...field,
      LIMIT
    ]
  },
  ATextarea: {
    component: ATextarea,
    gallery: [
      {
        cols: [
          state('기본'),
          state('입력됨', {}, { modelValue: '대기질 측정값을 시간 단위로 수집합니다.' }),
          state('힌트', { hint: '200자 이내로 입력하세요' }),
          state('오류', { error: '설명을 입력하세요' }),
          state('비활성', { disabled: true }, { modelValue: '대기질 측정값' })
        ]
      }
    ],
    model: '',
    width: 'w-72',
    props: limitProps,
    propsCode: limitCode,
    controls: [{ prop: 'rows', type: 'number', min: 2, max: 8, default: 3 }, ...field, LIMIT]
  },
  ASelect: {
    component: ASelect,
    gallery: [
      {
        title: '상태',
        cols: [
          state('기본'),
          state('선택됨', {}, { modelValue: '사과' }),
          state('힌트', { hint: '하나를 고르세요' }),
          state('오류', { error: '과일을 고르세요' }),
          state('필수', { required: true }),
          state('비활성', { disabled: true }, { modelValue: '사과' })
        ]
      },
      { title: '크기', cols: 'size' }
    ],
    model: '',
    modelFor: (v) => (v.multiple ? [] : ''),
    width: 'w-64',
    fixed: { options: fruits },
    fixedCode: ':options="options"',
    controls: [
      { prop: 'size', type: 'radio', options: SIZES, default: 'xl' },
      { prop: 'multiple', type: 'switch', default: false },
      { prop: 'searchable', type: 'switch', default: false },
      ...field
    ]
  },
  ACombobox: {
    component: ACombobox,
    gallery: [
      { cols: [state('기본'), state('선택됨', {}, { modelValue: '사과' }), state('비활성', { disabled: true }, { modelValue: '사과' })] }
    ],
    model: '',
    fixed: { ariaLabel: '과일' },
    fixedCode: ':options="options" aria-label="과일"',
    props: (v) => ({ options: v.many ? cities : fruits }),
    controls: [
      { prop: 'many', label: '옵션 40개', type: 'switch', virtual: true, default: false },
      { prop: 'placeholder', type: 'text', default: '선택하세요' },
      { prop: 'width', type: 'select', options: ['160px', '200px', '280px'], default: '200px' },
      { prop: 'size', type: 'radio', options: ['sm', 'md', 'lg', 'xl'], default: 'xl' },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ACheckbox: {
    component: ACheckbox,
    slot: '알림 받기',
    model: true,
    gallery: [
      {
        cols: [
          state('선택 안 됨', {}, { modelValue: false }),
          state('선택됨', {}, { modelValue: true }),
          state('일부 선택', { indeterminate: true }, { modelValue: false })
        ],
        rows: [state('기본'), state('비활성', { disabled: true })]
      }
    ],
    controls: [
      { prop: 'indeterminate', type: 'switch', default: false },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ASwitch: {
    component: ASwitch,
    gallery: [
      {
        cols: [state('꺼짐', {}, { modelValue: false }), state('켜짐', {}, { modelValue: true })],
        rows: [state('기본'), state('비활성', { disabled: true })]
      }
    ],
    slot: '자동 저장',
    model: true,
    controls: [{ prop: 'disabled', type: 'switch', default: false }]
  },
  ARadioGroup: {
    component: ARadioGroup,
    gallery: [
      {
        cols: [
          state('세로'),
          state('가로', { orientation: 'horizontal' }),
          state('일부 비활성', { partial: true }),
          state('비활성', { disabled: true })
        ]
      }
    ],
    model: 'basic',
    fixed: { ariaLabel: '요금제' },
    fixedCode: ':options="options" aria-label="요금제"',
    props: (v) => ({ options: v.partial ? plans.map((p) => (p.value === 'pro' ? { ...p, disabled: true } : p)) : plans }),
    controls: [
      { prop: 'partial', label: '일부 옵션 비활성', type: 'switch', virtual: true, default: false },
      { prop: 'orientation', type: 'radio', options: ['vertical', 'horizontal'], default: 'vertical' },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  AChoiceCard: {
    component: AChoiceCard,
    gallery: [
      { rows: [state('세로'), state('가로', { orientation: 'horizontal' }), state('비활성', { disabled: true })] },
      { title: '복수 선택', rows: [state('여러 개 고름', { multiple: true }, { modelValue: ['basic', 'team'] })] }
    ],
    model: 'basic',
    modelFor: (v) => (v.multiple ? ['basic'] : 'basic'),
    width: 'w-full max-w-md',
    fixed: { options: planCards, ariaLabel: '요금제' },
    fixedCode: ':options="options" aria-label="요금제"',
    controls: [
      { prop: 'orientation', type: 'radio', options: ['vertical', 'horizontal'], default: 'vertical' },
      { prop: 'multiple', type: 'switch', default: false },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ASegmentedControl: {
    component: ASegmentedControl,
    gallery: [{ cols: 'size', rows: [state('기본'), state('비활성', { disabled: true })] }],
    model: 'basic',
    fixed: { options: plans, ariaLabel: '요금제' },
    fixedCode: ':options="options" aria-label="요금제"',
    controls: [
      { prop: 'size', type: 'radio', options: ['sm', 'md'], default: 'sm' },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  AFilterChip: {
    component: AFilterChip,
    gallery: [
      {
        cols: [state('기본'), state('선택됨', { active: true }), state('개수 없음', { count: null }), state('비활성', { disabled: true })]
      },
      { title: '채운 모양', cols: [state('기본', { variant: 'solid' }), state('선택됨', { variant: 'solid', active: true })] }
    ],
    controls: [
      { prop: 'variant', type: 'radio', options: ['outline', 'solid'], default: 'outline' },
      { prop: 'label', type: 'text', default: '', initial: '의료' },
      { prop: 'count', type: 'number', min: 0, max: 2000, default: null, initial: 128 },
      { prop: 'active', type: 'switch', default: false },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ASlider: {
    component: ASlider,
    gallery: [{ cols: [state('기본'), state('값 표시', { showValue: true }), state('비활성', { disabled: true })] }],
    model: 40,
    width: 'w-64',
    fixed: { ariaLabel: '음량' },
    fixedCode: 'aria-label="음량"',
    controls: [
      { prop: 'step', type: 'select', options: [1, 5, 10, 25], default: 1 },
      { prop: 'showValue', type: 'switch', default: false },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  AAlert: {
    component: AAlert,
    gallery: [{ rows: 'variant' }],
    width: 'w-full max-w-md',
    slots: (v) =>
      v.action
        ? {
            default: () => [
              h(AButton, { variant: 'secondary', size: 'md' }, () => '되돌리기'),
              h(AButton, { variant: 'ghost', size: 'md' }, () => '자세히 보기')
            ]
          }
        : {},
    slotCode: (v) =>
      v.action
        ? '  <AButton variant="secondary" size="md">되돌리기</AButton>\n  <AButton variant="ghost" size="md">자세히 보기</AButton>'
        : '',
    controls: [
      { prop: 'action', label: '버튼', type: 'switch', virtual: true, default: false, initial: true },
      { prop: 'variant', type: 'radio', options: ['info', 'success', 'warning', 'danger'], default: 'info' },
      { prop: 'title', type: 'text', default: '', initial: '저장이 완료되었습니다.' },
      { prop: 'description', type: 'text', default: '', initial: '변경한 설정이 바로 적용됩니다.' },
      { prop: 'closable', type: 'switch', default: false }
    ]
  },
  AToast: {
    component: AToast,
    gallery: [{ rows: 'variant' }],
    controls: [
      { prop: 'variant', type: 'select', options: ['default', 'info', 'success', 'warning', 'danger'], default: 'default' },
      { prop: 'title', type: 'text', default: '', initial: '업로드가 완료되었습니다' },
      { prop: 'description', type: 'text', default: '', initial: '파일 3개를 올렸습니다.' },
      { prop: 'actionLabel', type: 'text', default: '' },
      { prop: 'closable', type: 'switch', default: false }
    ]
  },
  AAvatar: {
    component: AAvatar,
    gallery: [
      { title: '크기', cols: 'size', rows: [state('이니셜'), state('사진', { photo: '있음' })] },
      { title: '색', cols: pick('tone', ['auto', ...TONES]) }
    ],
    fixed: { alt: '사용자' },
    fixedCode: 'alt="사용자"',
    props: (v) => (v.photo === '있음' ? { src: avatarSample } : {}),
    propsCode: (v) => (v.photo === '있음' ? ['src="/profile.jpg"'] : []),
    controls: [
      { prop: 'photo', label: '사진', type: 'radio', virtual: true, options: ['없음', '있음'], default: '없음' },
      { prop: 'initials', type: 'text', default: '', initial: '김지' },
      { prop: 'size', type: 'radio', options: ['sm', 'md', 'lg', 'xl', '2xl'], default: 'lg' },
      { prop: 'tone', type: 'select', options: ['auto', ...TONES], default: 'auto' }
    ]
  },
  AProgress: {
    component: AProgress,
    gallery: [
      {
        cols: [
          state('0%', { value: 0 }),
          state('60%', { value: 60 }),
          state('100%', { value: 100 }),
          state('진행 중', { indeterminate: true })
        ]
      },
      { title: '색', cols: pick('tone', ['primary', 'success', 'warning', 'danger', 'info']), rows: [state('60%', { value: 60 })] }
    ],
    width: 'w-64',
    fixed: { ariaLabel: '진행률' },
    fixedCode: 'aria-label="진행률"',
    controls: [
      { prop: 'value', type: 'number', min: 0, max: 100, default: 0, initial: 60 },
      { prop: 'tone', type: 'radio', options: ['primary', 'success', 'warning', 'danger', 'info'], default: 'primary' },
      { prop: 'indeterminate', type: 'switch', default: false }
    ]
  },
  AEmptyState: {
    component: AEmptyState,
    gallery: [{ rows: [state('md'), state('sm', { size: 'sm' }), state('버튼', { action: true })] }],
    width: 'w-full max-w-sm',
    props: (v) => (v.icons ? { icon: SearchX } : {}),
    propsCode: (v) => (v.icons ? [':icon="SearchX"'] : []),
    slots: (v) => ({
      ...(v.action ? { default: () => h(AButton, { variant: 'secondary', size: 'md' }, () => '검색어 지우기') } : {}),
      ...(v.inlineLink
        ? {
            description: () => [
              '다른 검색어로 찾거나 ',
              h(
                'button',
                {
                  type: 'button',
                  class:
                    'p-0 border-none bg-transparent font-sans text-sm font-medium text-text-primary underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring'
                },
                '조건을 모두 해제'
              ),
              ' 해 보세요.'
            ]
          }
        : {})
    }),
    slotCode: (v) =>
      [
        v.inlineLink &&
          '  <template #description>\n    다른 검색어로 찾거나\n    <button type="button" class="p-0 border-none bg-transparent font-sans text-sm font-medium text-text-primary underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring" @click="clearFilters">조건을 모두 해제</button>\n    해 보세요.\n  </template>',
        v.action && '  <AButton variant="secondary" size="md">검색어 지우기</AButton>'
      ]
        .filter(Boolean)
        .join('\n'),
    controls: [
      { ...ICONS, initial: true },
      { prop: 'action', label: '버튼', type: 'switch', virtual: true, default: false },
      { prop: 'inlineLink', label: '설명 안 글자 버튼(description 슬롯)', type: 'switch', virtual: true, default: false },
      { prop: 'title', type: 'text', default: '', initial: '검색 결과가 없습니다' },
      { prop: 'description', type: 'text', default: '', initial: '다른 검색어로 다시 시도해 보세요.' },
      { prop: 'size', type: 'radio', options: ['sm', 'md'], default: 'md' },
      { prop: 'bordered', type: 'switch', default: false }
    ]
  },
  ACard: {
    component: ACard,
    gallery: [{ cols: 'elevation' }],
    /* 화면 안에 놓이는 요약 칸을 보여 준다. 확인과 취소 버튼을 넣으면 대화상자와 구분되지 않는다 */
    slots: (v) => ({
      default: () =>
        h('div', { class: 'flex flex-col gap-2' }, [
          h('div', { class: 'flex justify-between text-sm text-text-secondary' }, [text('', '집행률'), text('tabular-nums', '64%')]),
          h(AProgress, { value: 64, ariaLabel: '집행률' })
        ]),
      ...(v.header
        ? {
            header: () =>
              h('div', { class: 'flex items-center justify-between gap-3' }, [
                text('text-base font-semibold text-text-primary', '공공문서 이해 모델'),
                h(ABadge, { tone: 'info', size: 'sm' }, () => '진행 중')
              ])
          }
        : {}),
      ...(v.footer
        ? {
            footer: () => [
              text('text-sm text-text-tertiary', 'D-9 중간 평가'),
              h(AButton, { variant: 'ghost', size: 'sm' }, () => '자세히')
            ]
          }
        : {})
    }),
    slotCode: (v) =>
      [
        v.header &&
          '  <template #header>\n    <span>공공문서 이해 모델</span>\n    <ABadge tone="info" size="sm">진행 중</ABadge>\n  </template>',
        '  <AProgress :value="64" aria-label="집행률" />',
        v.footer &&
          '  <template #footer>\n    <span>D-9 중간 평가</span>\n    <AButton variant="ghost" size="sm">자세히</AButton>\n  </template>'
      ]
        .filter(Boolean)
        .join('\n'),
    controls: [
      { prop: 'header', label: 'header 슬롯', type: 'switch', virtual: true, default: false },
      { prop: 'footer', label: 'footer 슬롯', type: 'switch', virtual: true, default: false, initial: true },
      { prop: 'footerAlign', type: 'radio', options: ['between', 'end', 'start'], default: 'between' },
      { prop: 'title', type: 'text', default: '', initial: '공공문서 이해 모델' },
      { prop: 'description', type: 'text', default: '', initial: 'IITP, 2025-01 ~ 2028-12' },
      { prop: 'elevation', type: 'radio', options: [0, 1, 2, 3], default: 0 }
    ]
  },
  ALabel: {
    component: ALabel,
    gallery: [{ cols: [state('기본'), state('필수', { required: true }), state('비활성', { disabled: true })] }],
    slot: '이름',
    controls: [
      { prop: 'required', type: 'switch', default: false },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ATooltip: {
    component: ATooltip,
    slots: { default: () => h(AButton, { variant: 'secondary' }, () => '마우스를 올려 보세요') },
    slotCode: '  <AButton variant="secondary">마우스를 올려 보세요</AButton>',
    controls: [
      { prop: 'text', type: 'text', default: '', initial: '보관함에 추가' },
      { prop: 'placement', type: 'select', options: PLACEMENTS, default: 'top' },
      { prop: 'delay', type: 'select', options: [0, 300, 700], default: 0 }
    ]
  },
  AMediaCard: {
    component: AMediaCard,
    gallery: [{ cols: 'cover' }],
    width: 'w-80',
    fixed: { href: '#' },
    fixedCode: 'href="/guides/colors"',
    models: { bookmarked: false },
    controls: [
      { prop: 'cover', type: 'radio', options: ['blue', 'purple', 'warm', 'green', 'neutral'], default: 'blue', initial: 'warm' },
      { prop: 'meta', type: 'text', default: '', initial: '가이드 · 5분' },
      { prop: 'title', type: 'text', default: '', initial: '색 정리부터 시작하기' },
      { prop: 'description', type: 'text', default: '', initial: '작은 팀이 디자인 시스템을 만들 때 가장 먼저 할 일' },
      { prop: 'bookmarkable', type: 'switch', default: false, initial: true }
    ]
  },
  AGantt: {
    component: AGantt,
    gallery: [{ cols: [state('기본'), state('범례 없음', { legend: false })] }],
    width: 'w-full',
    fixed: {
      ariaLabel: '과제 일정',
      today: '2026-12-22',
      items: [
        {
          id: 1,
          label: '멀티모달 공공문서 이해 모델',
          description: 'IITP, 2 / 4차년도',
          start: '2025-01-01',
          end: '2028-12-31',
          milestones: [{ date: '2027-01-15', label: '단계평가' }]
        },
        {
          id: 2,
          label: '제조 설비 이상 탐지 플랫폼',
          description: 'KEIT, 3 / 3차년도',
          start: '2024-04-01',
          end: '2027-03-31',
          tone: 'warning',
          milestones: [{ date: '2027-02-01', label: '최종평가' }]
        },
        {
          id: 3,
          label: '의료 영상 판독 보조 AI 실증',
          description: 'KHIDI, 2 / 3차년도',
          start: '2025-07-01',
          end: '2028-06-30',
          tone: 'danger',
          milestones: [{ date: '2026-12-31', label: '중간점검' }]
        }
      ]
    },
    fixedCode: 'aria-label="과제 일정" :items="projects"',
    controls: [
      { prop: 'unit', type: 'radio', options: ['auto', 'year', 'month'], default: 'auto' },
      { prop: 'legend', type: 'switch', default: true }
    ]
  },
  AHoverCard: {
    component: AHoverCard,
    slots: { trigger: () => h(AButton, { variant: 'secondary' }, () => '@rnd') },
    slotCode: '  <template #trigger><AButton variant="secondary">@rnd</AButton></template>',
    controls: [
      { prop: 'title', type: 'text', default: '', initial: '@rnd' },
      { prop: 'description', type: 'text', default: '', initial: '디자인 토큰과 컴포넌트를 제공합니다.' },
      { prop: 'meta', type: 'text', default: '', initial: '2024년부터 운영' },
      { prop: 'placement', type: 'select', options: PLACEMENTS, default: 'bottom-start' },
      { prop: 'width', type: 'select', options: ['240px', '300px', '360px'], default: '300px' }
    ]
  },
  APopover: {
    component: APopover,
    model: false,
    slots: {
      trigger: ({ toggle }) => h(AButton, { variant: 'secondary', onClick: toggle }, () => '팝오버 열기'),
      content: ({ close }) =>
        h('div', { class: 'flex flex-col gap-3 rounded-lg border border-border-default bg-bg-surface p-4 shadow-elevation-2' }, [
          text('text-sm text-text-secondary', '팝오버 내용입니다. 바깥을 누르거나 Escape 로 닫습니다.'),
          h('div', { class: 'flex justify-end gap-2' }, [
            h(AButton, { variant: 'secondary', size: 'md', onClick: close }, () => '취소'),
            h(AButton, { size: 'md', onClick: close }, () => '확인')
          ])
        ])
    },
    slotCode:
      '  <template #trigger="{ toggle }"><AButton variant="secondary" @click="toggle">팝오버 열기</AButton></template>\n  <template #content>…</template>',
    controls: [
      { prop: 'placement', type: 'radio', options: ['auto', 'bottom', 'top'], default: 'auto' },
      { prop: 'align', type: 'radio', options: ['start', 'end'], default: 'start' },
      { prop: 'panelWidth', type: 'select', options: [200, 280, 360], default: 280 },
      { prop: 'autoFocus', type: 'switch', default: false }
    ]
  },
  ADialog: {
    component: ADialog,
    model: false,
    trigger: '대화상자 열기',
    slots: {
      default: (_, { values: v }) =>
        v.long
          ? Array.from({ length: 40 }, (_, i) =>
              h(
                'p',
                { class: 'm-0 text-sm text-text-secondary' },
                `제${i + 1}조. 본문이 길면 제목과 하단 버튼은 고정되고 본문만 스크롤됩니다.`
              )
            )
          : text('text-sm text-text-secondary', '본문 영역입니다. 입력이나 설명을 넣습니다.'),
      footer: ({ close }) => [
        h(AButton, { variant: 'secondary', size: 'md', onClick: close }, () => '취소'),
        h(AButton, { size: 'md', onClick: close }, () => '저장')
      ]
    },
    slotCode: '  본문\n  <template #footer="{ close }">…</template>',
    controls: [
      { prop: 'title', type: 'text', default: '', initial: '프로필 편집' },
      { prop: 'description', type: 'text', default: '', initial: '변경한 내용은 저장을 눌러야 반영됩니다.' },
      { prop: 'width', type: 'select', options: ['300px', '380px', '480px'], default: '300px', initial: '380px' },
      { prop: 'long', label: '긴 본문', type: 'switch', virtual: true, default: false },
      { prop: 'showClose', type: 'switch', default: false },
      { prop: 'closable', type: 'switch', default: true }
    ]
  },
  AAlertDialog: {
    component: AAlertDialog,
    model: false,
    trigger: '삭제',
    slots: (v) =>
      v.body
        ? {
            default: () => h('ul', { class: 'm-0 list-disc pl-5' }, [h('li', '문서 128개'), h('li', '공유 링크 12개')])
          }
        : {},
    slotCode: (v) => (v.body ? '  <ul>\n    <li>문서 128개</li>\n    <li>공유 링크 12개</li>\n  </ul>' : ''),
    note: 'closeOnConfirm 을 끄고 확인을 누르면 2초 동안 처리 중(loading)으로 표시한 뒤 닫힙니다.',
    /* closeOnConfirm 이 false 일 때 호출부가 할 일(처리 중 표시, 끝나면 닫기)을 흉내 낸다 */
    on: {
      confirm: ({ values, models }) => {
        if (values.closeOnConfirm) return
        values.loading = true
        setTimeout(() => {
          values.loading = false
          models.modelValue = false
        }, 2000)
      }
    },
    controls: [
      { prop: 'body', label: '본문 슬롯', type: 'switch', virtual: true, default: false },
      { prop: 'title', type: 'text', default: '정말 진행할까요?', initial: '정말 삭제할까요?' },
      { prop: 'description', type: 'text', default: '이 작업은 되돌릴 수 없습니다.', initial: '삭제한 항목은 되돌릴 수 없습니다.' },
      { prop: 'cancelText', type: 'text', default: '취소' },
      { prop: 'confirmText', type: 'text', default: '계속', initial: '삭제' },
      { prop: 'confirmVariant', type: 'radio', options: ['primary', 'danger'], default: 'primary', initial: 'danger' },
      { prop: 'closeOnConfirm', type: 'switch', default: true }
    ]
  },
  ADropdownMenu: {
    component: ADropdownMenu,
    props: (v) => ({
      sections: v.icons ? dropdownSections : dropdownSections.map((s) => s.map(noIcon)),
      ...(v.iconOnly ? { ariaLabel: '더보기' } : {})
    }),
    propsCode: (v) => (v.iconOnly ? ['aria-label="더보기"'] : []),
    fixedCode: ':sections="sections"',
    slots: (v) => (v.iconOnly ? { trigger: () => h(Ellipsis, { size: 16, 'aria-hidden': 'true' }) } : {}),
    slotCode: (v) => (v.iconOnly ? '  <template #trigger><Ellipsis :size="16" aria-hidden="true" /></template>' : ''),
    controls: [
      ICONS,
      { prop: 'iconOnly', type: 'switch', default: false },
      { prop: 'label', type: 'text', default: '', initial: '메뉴 열기' },
      { prop: 'heading', type: 'text', default: '', initial: '내 계정' },
      { prop: 'variant', type: 'radio', options: ['secondary', 'ghost'], default: 'secondary' },
      { prop: 'size', type: 'radio', options: ['sm', 'md', 'lg', 'xl'], default: 'xl' },
      { prop: 'align', type: 'radio', options: ['start', 'end'], default: 'start' },
      { prop: 'width', type: 'select', options: ['180px', '240px', '300px'], default: '240px' },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  AContextMenu: {
    component: AContextMenu,
    props: (v) => ({ items: v.icons ? menuItems : menuItems.map(noIcon) }),
    fixedCode: ':items="items"',
    slots: {
      default: () =>
        h(
          'div',
          {
            class:
              'flex h-28 w-64 items-center justify-center rounded-md border border-dashed border-border-strong text-sm text-text-tertiary'
          },
          '여기서 오른쪽 클릭'
        )
    },
    slotCode: '  <div>여기서 오른쪽 클릭</div>',
    controls: [ICONS, { prop: 'width', type: 'select', options: ['160px', '180px', '240px'], default: '180px' }]
  },
  ACommand: {
    component: ACommand,
    fixed: { ariaLabel: '명령 검색' },
    props: (v) => ({ items: v.icons ? commandItems : commandItems.map(noIcon) }),
    fixedCode: ':items="items" aria-label="명령 검색"',
    controls: [
      ICONS,
      { prop: 'maxHeight', type: 'select', options: ['120px', '200px', '320px'], default: '320px' },
      { prop: 'placeholder', type: 'text', default: '명령이나 검색어를 입력하세요' },
      { prop: 'groupLabel', type: 'text', default: '', initial: '추천' },
      { prop: 'limit', type: 'number', min: 0, max: 5, default: 0 },
      { prop: 'width', type: 'select', options: ['280px', '340px', '400px'], default: '340px' }
    ]
  },
  AMenubar: {
    component: AMenubar,
    model: 'file',
    fixed: {
      items: [
        { label: '파일', value: 'file' },
        { label: '편집', value: 'edit' },
        { label: '보기', value: 'view' },
        { label: '도움말', value: 'help', disabled: true }
      ]
    },
    fixedCode: ':items="items"',
    controls: []
  },
  ANavigationMenu: {
    component: ANavigationMenu,
    model: 'dashboard',
    fixed: {
      items: [
        ...navItems.slice(0, 2),
        {
          label: '탐색',
          children: [
            { label: '주제 탐색', value: 'topics' },
            { label: '관계 탐색', value: 'relations' }
          ]
        },
        navItems[2]
      ],
      ariaLabel: '주 메뉴'
    },
    fixedCode: ':items="items" aria-label="주 메뉴"',
    controls: [{ prop: 'menuWidth', type: 'select', options: ['160px', '192px', '240px'], default: '192px' }]
  },
  ALineTabs: {
    component: ALineTabs,
    model: '개요',
    width: 'w-full max-w-sm',
    fixed: { tabs: [{ label: '개요' }, { label: '분석' }, { label: '보고서' }, { label: '보관함', disabled: true }] },
    fixedCode: ':tabs="tabs"',
    controls: []
  },
  APagination: {
    component: APagination,
    models: { page: 1, perPage: 10 },
    width: 'w-full max-w-md',
    fixed: { perPageLabel: '페이지당 개수', perPageText: (n) => `${n}개씩 보기`, pageText: (p, c) => `${c}쪽 중 ${p}쪽` },
    fixedCode: ':per-page-text="(n) => `${n}개씩 보기`" :page-text="(p, c) => `${c}쪽 중 ${p}쪽`"',
    controls: [
      { prop: 'total', type: 'number', min: 0, max: 500, default: undefined, initial: 95 },
      { prop: 'prevLabel', type: 'text', default: '이전' },
      { prop: 'nextLabel', type: 'text', default: '다음' }
    ]
  },
  ADescriptionList: {
    component: ADescriptionList,
    gallery: [{ rows: [state('가로', { layout: 'horizontal' }), state('세로', { layout: 'vertical', columns: 3 })] }],
    width: 'w-full max-w-2xl',
    fixed: {
      items: [
        { label: '과제 번호', value: 'RS-2025-01021' },
        { label: '전문기관', value: 'IITP' },
        { label: '수행 기간', value: '2025-04-01 ~ 2028-12-31' },
        { label: '총 사업비', value: '18억 원' },
        { label: '연구책임자', value: '김하늘' },
        { label: '공동 기관', value: '' }
      ]
    },
    controls: [
      { prop: 'layout', type: 'radio', options: ['horizontal', 'vertical'], default: 'horizontal' },
      { prop: 'columns', type: 'select', options: [1, 2, 3, 4], default: 2 },
      { prop: 'emptyText', type: 'text', default: '-' }
    ]
  },
  ANotificationList: {
    component: ANotificationList,
    gallery: [{ rows: [state('종류 탭', { withTabs: true }), state('탭 없음', { withTabs: false })] }],
    width: 'w-110 h-120 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-hidden',
    fixed: { items: notifications },
    props: (v) => ({ tabs: v.withTabs ? notificationTabs : [] }),
    fixedCode: ':items="notifications"',
    controls: [
      { prop: 'withTabs', label: '종류 탭', type: 'switch', virtual: true, default: true, initial: true },
      { prop: 'unreadOnly', type: 'switch', default: false },
      { prop: 'title', type: 'text', default: '알림' }
    ]
  },
  AResourceList: {
    component: AResourceList,
    gallery: [{ rows: [state('카드', { view: 'grid' }), state('목록', { view: 'list' })] }],
    width: 'w-full',
    fixed: { items: resourceItems, ariaLabel: '데이터 자원' },
    fixedCode: ':items="items" aria-label="데이터 자원"',
    slots: (v) =>
      v.actions
        ? {
            actions: ({ item }) =>
              h(
                ADropdownMenu,
                { sections: resourceMenu, iconOnly: true, variant: 'ghost', size: 'sm', align: 'end', ariaLabel: `${item.title} 메뉴` },
                { trigger: () => h(Ellipsis, { size: 16, 'aria-hidden': 'true' }) }
              )
          }
        : {},
    slotCode: (v) =>
      v.actions
        ? '  <template #actions="{ item }">\n    <ADropdownMenu :sections="menu" icon-only variant="ghost" size="sm" align="end" :aria-label="`${item.title} 메뉴`">\n      <template #trigger><Ellipsis :size="16" aria-hidden="true" /></template>\n    </ADropdownMenu>\n  </template>'
        : '',
    controls: [
      { prop: 'view', type: 'radio', options: ['grid', 'list'], default: 'grid' },
      { prop: 'columns', type: 'select', options: ['auto', 2, 3, 4, 5], default: 'auto' },
      { prop: 'actions', type: 'switch', virtual: true, label: '더보기 메뉴', default: false, initial: true }
    ]
  },
  ADataTable: {
    component: ADataTable,
    gallery: [{ rows: [...pick('density', ['compact', 'comfortable', 'spacious']), state('빈 상태', { empty: true })] }],
    model: 2,
    /* multiple 이면 v-model 이 id 배열이라 옵션을 바꿀 때 값 형태를 맞춘다 */
    modelFor: (v) => (v.multiple ? [2] : 2),
    width: 'w-full max-w-md',
    fixed: {
      columns: [
        { key: 'name', label: '파일명', width: '2fr' },
        { key: 'type', label: '형식' },
        { key: 'size', label: '크기', align: 'right' }
      ],
      emptyText: '조건에 맞는 파일이 없습니다'
    },
    props: (v) => ({ rows: v.empty ? [] : tableRows }),
    fixedCode: ':columns="columns" :rows="rows"',
    slots: (v) => (v.cell ? { 'cell-type': ({ value }) => h(ABadge, { tone: 'blue', size: 'sm' }, () => value) } : {}),
    slotCode: (v) => (v.cell ? '  <template #cell-type="{ value }"><ABadge tone="blue" size="sm">{{ value }}</ABadge></template>' : ''),
    controls: [
      { prop: 'cell', label: '셀 슬롯(배지)', type: 'switch', virtual: true, default: false },
      { prop: 'empty', label: '빈 상태', type: 'switch', virtual: true, default: false },
      { prop: 'density', type: 'radio', options: ['compact', 'comfortable', 'spacious'], default: 'comfortable' },
      { prop: 'selectable', type: 'switch', default: true },
      { prop: 'multiple', type: 'switch', default: false },
      { prop: 'deselectable', type: 'switch', default: false }
    ]
  },
  AAccordion: {
    component: AAccordion,
    width: 'w-full max-w-md',
    fixed: {
      items: [
        { title: '배송은 얼마나 걸리나요?', content: '보통 2~3일 안에 도착합니다.' },
        { title: '환불할 수 있나요?', content: '받은 날부터 7일 안에 신청할 수 있습니다.' },
        { title: '문의는 어디로 하나요?', content: '고객 센터로 연락해 주세요.' }
      ]
    },
    fixedCode: ':items="items"',
    controls: [
      { prop: 'multiple', type: 'switch', default: false },
      { prop: 'marker', type: 'text', default: '', initial: 'Q' }
    ]
  },
  ACalendar: {
    component: ACalendar,
    models: { modelValue: new Date(2026, 10, 16), start: null, end: null },
    props: (v) => (v.limit ? { min: new Date(2026, 10, 8), max: new Date(2026, 10, 26) } : {}),
    propsCode: (v) => (v.limit ? [':min="min"', ':max="max"'] : []),
    controls: [
      { prop: 'limit', label: 'min·max 제한 (8일~26일)', type: 'switch', virtual: true, default: false },
      { prop: 'range', type: 'switch', default: false },
      { prop: 'width', type: 'select', options: ['280px', '320px'], default: '280px' }
    ]
  },
  ASideNav: {
    component: ASideNav,
    /* 사이드바는 높이를 채워야 해서 무대 높이를 정해 준다 */
    width: 'flex h-150',
    model: 'projects',
    fixed: {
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
        },
        {
          group: '관리',
          items: [
            { value: 'members', label: '구성원', icon: Users },
            { value: 'settings', label: '설정', icon: Settings }
          ]
        }
      ],
      icon: Layers,
      subtitle: 'R&D 과제 관리 · 2026'
    },
    fixedCode: ':items="items" :icon="Layers" subtitle="R&D 과제 관리 · 2026"',
    props: (v) => ({
      ...(v.withLinks ? { links: [{ value: 'help', label: '도움말', icon: CircleHelp }] } : {}),
      ...(v.withUser ? { user: { name: '김하늘', role: '연구책임자' }, userMenu: [[{ label: '내 정보' }], [{ label: '로그아웃' }]] } : {})
    }),
    propsCode: (v) => [...(v.withLinks ? [':links="links"'] : []), ...(v.withUser ? [':user="user"', ':user-menu="userMenu"'] : [])],
    controls: [
      { prop: 'title', type: 'text', default: '', initial: 'AI 데이터 플랫폼 고도화' },
      { prop: 'switchable', type: 'switch', default: false, initial: true },
      { prop: 'searchLabel', type: 'text', default: '', initial: '메뉴 검색' },
      { prop: 'withLinks', label: '보조 링크', type: 'switch', virtual: true, default: true },
      { prop: 'withUser', label: '계정 줄', type: 'switch', virtual: true, default: true }
    ]
  },
  ASelectionBar: {
    component: ASelectionBar,
    note: 'count 를 올리면 화면 아래에 막대가 뜹니다.',
    /* All Components 카드에서는 옵션 패널이 없으므로 버튼으로 count 를 켜고 끈다 */
    toggle: { prop: 'count', value: 2, label: '2건 선택하기' },
    slots: { default: () => h(AButton, { variant: 'secondary' }, () => '다운로드') },
    slotCode: '  <AButton variant="secondary">다운로드</AButton>',
    on: { clear: ({ values }) => (values.count = 0) },
    controls: [
      { prop: 'count', type: 'number', min: 0, max: 20, default: undefined, initial: 0 },
      { prop: 'label', type: 'text', default: '건 선택됨' },
      { prop: 'clearLabel', type: 'text', default: '', initial: '선택 해제' },
      { prop: 'reserveSpace', type: 'switch', default: true }
    ]
  },
  AFormField: {
    component: AFormField,
    gallery: [
      {
        cols: [
          state('기본'),
          state('오류', { error: '하나 이상 고르세요' }),
          state('필수', { required: true }),
          state('비활성', { disabled: true })
        ]
      }
    ],
    width: 'w-80',
    slots: {
      default: ({ attrs, disabled }) =>
        h('div', { class: 'flex flex-col gap-2', role: 'group', 'aria-labelledby': attrs.id + '-label', ...attrs }, [
          h(ACheckbox, { modelValue: true, disabled }, () => '이메일'),
          h(ACheckbox, { disabled }, () => '문자 메시지')
        ])
    },
    slotCode: '  <template #default="{ attrs }">\n    <div role="group" v-bind="attrs">…</div>\n  </template>',
    controls: [
      { prop: 'label', type: 'text', default: '', initial: '알림 받을 방법' },
      { prop: 'hint', type: 'text', default: '', initial: '하나 이상 고릅니다.' },
      { prop: 'error', type: 'text', default: '' },
      { prop: 'required', type: 'switch', default: false },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ABreadcrumb: {
    component: ABreadcrumb,
    gallery: [{ rows: [state('전체'), state('줄임', { maxItems: 3 })] }],
    props: (v) => ({
      items: [
        { label: '홈', href: '#' },
        { label: '데이터 관리', href: '#' },
        { label: '데이터셋', href: '#' },
        { label: '수집 이력', href: '#' },
        { label: v.current }
      ]
    }),
    propsCode: () => [':items="items"'],
    on: { select: (_, item, e) => e.preventDefault() },
    controls: [
      { prop: 'current', label: '현재 페이지', type: 'text', virtual: true, default: '상세 정보' },
      { prop: 'maxItems', type: 'radio', options: [0, 3, 4], default: 0 }
    ]
  },
  ASkeleton: {
    component: ASkeleton,
    gallery: [
      { cols: [state('text'), state('rect', { variant: 'rect' }), state('circle', { variant: 'circle', width: '48px', height: '48px' })] }
    ],
    width: 'w-80',
    controls: [
      { prop: 'variant', type: 'radio', options: ['text', 'rect', 'circle'], default: 'text' },
      { prop: 'width', type: 'select', options: ['100%', '48px', '200px'], default: '100%' },
      { prop: 'height', type: 'select', options: ['80px', '160px'], default: '80px' },
      { prop: 'lines', type: 'number', min: 1, max: 6, default: 3 },
      { prop: 'animated', type: 'switch', default: true }
    ]
  },
  ASpinner: {
    component: ASpinner,
    gallery: [{ cols: 'size' }],
    controls: [
      { prop: 'size', type: 'radio', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'showLabel', type: 'switch', default: false, initial: true },
      { prop: 'label', type: 'text', default: '불러오는 중' }
    ]
  },
  ADatePicker: {
    component: ADatePicker,
    gallery: [
      {
        title: '상태',
        cols: [
          state('기본'),
          state('선택됨', {}, { modelValue: new Date(2026, 10, 16) }),
          state('기간', { range: true }, { start: new Date(2026, 10, 9), end: new Date(2026, 10, 16) }),
          state('오류', { error: '날짜를 고르세요' }),
          state('필수', { required: true }),
          state('비활성', { disabled: true })
        ]
      },
      { title: '크기', cols: 'size' }
    ],
    width: 'w-72',
    models: { modelValue: null, start: null, end: null },
    props: (v) => (v.limit ? { min: new Date(2026, 10, 8), max: new Date(2026, 10, 26) } : {}),
    propsCode: (v) => (v.limit ? [':min="min"', ':max="max"'] : []),
    controls: [
      { prop: 'range', type: 'switch', default: false },
      { prop: 'label', type: 'text', default: '', initial: '수집 기간' },
      { prop: 'placeholder', type: 'text', default: '날짜 선택' },
      { prop: 'hint', type: 'text', default: '' },
      { prop: 'error', type: 'text', default: '' },
      { prop: 'size', type: 'radio', options: SIZES, default: 'xl' },
      { prop: 'clearable', type: 'switch', default: false, initial: true },
      { prop: 'limit', label: 'min·max 제한 (8일~26일)', type: 'switch', virtual: true, default: false },
      { prop: 'required', type: 'switch', default: false },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  AFileUpload: {
    component: AFileUpload,
    gallery: [
      { rows: [state('기본'), state('오류', { error: '10MB 이하 파일만 올릴 수 있습니다' }), state('비활성', { disabled: true })] }
    ],
    props: (v) => ({
      ...(v.type === '제한 없음' ? {} : { accept: v.type }),
      ...(v.size === '제한 없음' ? {} : { maxSize: v.size === '10MB' ? 10 * 1024 * 1024 : 1024 })
    }),
    propsCode: (v) => [
      ...(v.type === '제한 없음' ? [] : [`accept="${v.type}"`]),
      ...(v.size === '제한 없음' ? [] : [`:max-size="${v.size === '10MB' ? '10 * 1024 * 1024' : '1024'}"`])
    ],
    width: 'w-[420px]',
    model: [],
    controls: [
      { prop: 'label', type: 'text', default: '', initial: '데이터 파일' },
      { prop: 'description', type: 'text', default: '', initial: 'CSV, XLSX 파일 · 최대 10MB' },
      {
        prop: 'type',
        label: 'accept',
        type: 'select',
        virtual: true,
        options: ['제한 없음', '.csv,.xlsx', 'image/*'],
        default: '.csv,.xlsx'
      },
      { prop: 'size', label: 'maxSize', type: 'radio', virtual: true, options: ['제한 없음', '10MB', '1KB'], default: '10MB' },
      { prop: 'multiple', type: 'switch', default: false, initial: true },
      { prop: 'hint', type: 'text', default: '' },
      { prop: 'error', type: 'text', default: '' },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ASheet: {
    component: ASheet,
    model: false,
    trigger: '시트 열기',
    slots: {
      default: () => [
        h(AInput, { label: '데이터셋 이름', modelValue: '대기질 측정값' }),
        h(ATextarea, { label: '설명', modelValue: '시간 단위로 수집한 측정소별 대기질 데이터입니다.' })
      ],
      footer: ({ close }) => [
        h(AButton, { variant: 'secondary', size: 'md', onClick: close }, () => '취소'),
        h(AButton, { size: 'md', onClick: close }, () => '저장')
      ]
    },
    slotCode: '  본문\n  <template #footer="{ close }">…</template>',
    controls: [
      { prop: 'title', type: 'text', default: '', initial: '데이터셋 편집' },
      { prop: 'description', type: 'text', default: '', initial: '변경한 내용은 저장을 눌러야 반영됩니다.' },
      { prop: 'side', type: 'radio', options: ['right', 'left'], default: 'right' },
      { prop: 'width', type: 'select', options: ['400px', '480px', '640px'], default: '400px' },
      { prop: 'closable', type: 'switch', default: true },
      { prop: 'showClose', type: 'switch', default: true }
    ]
  },
  ANumberInput: {
    component: ANumberInput,
    gallery: [
      { title: '상태', cols: [state('기본'), state('오류', { error: '60 이하로 입력하세요' }), state('비활성', { disabled: true })] },
      { title: '크기', cols: 'size' }
    ],
    width: 'w-60',
    model: 20,
    controls: [
      { prop: 'label', type: 'text', default: '', initial: '수집 주기' },
      { prop: 'unit', type: 'text', default: '', initial: '분' },
      { prop: 'min', type: 'number', min: 0, max: 100, default: undefined, initial: 5 },
      { prop: 'max', type: 'number', min: 0, max: 1000, default: undefined, initial: 60 },
      { prop: 'step', type: 'select', options: [1, 5, 0.5], default: 1, initial: 5 },
      { prop: 'align', type: 'radio', options: ['left', 'right'], default: 'left' },
      { prop: 'hint', type: 'text', default: '', initial: '5분에서 60분 사이로 정합니다.' },
      { prop: 'error', type: 'text', default: '' },
      { prop: 'size', type: 'radio', options: SIZES, default: 'xl' },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ATagInput: {
    component: ATagInput,
    gallery: [
      {
        title: '상태',
        cols: [
          state('기본'),
          state('비어 있음', {}, { modelValue: [] }),
          state('오류', { error: '키워드는 5개까지 넣을 수 있습니다' }),
          state('비활성', { disabled: true })
        ]
      },
      { title: '크기', cols: 'size' }
    ],
    width: 'w-80',
    model: ['대기질', '미세먼지'],
    controls: [
      { prop: 'label', type: 'text', default: '', initial: '키워드' },
      { prop: 'placeholder', type: 'text', default: '', initial: '입력 후 Enter' },
      { prop: 'maxTags', type: 'number', min: 0, max: 10, default: 0, initial: 5 },
      { prop: 'hint', type: 'text', default: '', initial: '쉼표나 Enter로 구분합니다.' },
      { prop: 'error', type: 'text', default: '' },
      { prop: 'size', type: 'radio', options: SIZES, default: 'xl' },
      { prop: 'disabled', type: 'switch', default: false }
    ]
  },
  ATreeView: {
    component: ATreeView,
    gallery: [{ cols: [state('기본'), state('체크', { checkable: true })] }],
    width: 'w-72',
    models: { modelValue: 'air-2025', expanded: ['env', 'air'], checked: ['air-2024'] },
    slots: (v) =>
      v.actions
        ? {
            actions: ({ node }) =>
              [node.children ? [Plus, '하위 항목 추가'] : null, [Ellipsis, '더 보기']].filter(Boolean).map(([icon, label]) =>
                h(
                  'button',
                  {
                    type: 'button',
                    'aria-label': `${node.label} ${label}`,
                    class:
                      'inline-flex items-center justify-center w-6 h-6 p-0 border-none rounded-sm bg-transparent text-icon-default cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-focus-ring'
                  },
                  h(icon, { size: 16, 'stroke-width': 2, 'aria-hidden': 'true' })
                )
              )
          }
        : {},
    slotCode: (v) => (v.actions ? '  <template #actions="{ node }">…</template>' : ''),
    fixed: {
      ariaLabel: '데이터 카탈로그',
      items: [
        {
          id: 'env',
          label: '환경',
          count: 128,
          children: [
            {
              id: 'air',
              label: '대기질',
              count: 42,
              children: [
                { id: 'air-2024', label: '2024년 측정값', count: 21 },
                { id: 'air-2025', label: '2025년 측정값', count: 21 }
              ]
            },
            { id: 'water', label: '수질', count: 86, children: [{ id: 'water-river', label: '하천', count: 86 }] }
          ]
        },
        { id: 'traffic', label: '교통', count: 64, children: [{ id: 'traffic-bus', label: '버스 노선', count: 64 }] },
        { id: 'archive', label: '보관함', disabled: true }
      ]
    },
    fixedCode: ':items="items"',
    controls: [
      { prop: 'checkable', type: 'switch', default: false },
      { prop: 'actions', label: '오른쪽 동작 버튼', type: 'switch', virtual: true, default: false },
      { prop: 'showIcons', type: 'switch', default: true },
      { prop: 'indent', type: 'select', options: [16, 20, 24], default: 20 }
    ]
  },
  AStepper: {
    component: AStepper,
    gallery: [{ rows: [state('가로'), state('오류', { error: true }), state('세로', { orientation: 'vertical' })] }],
    width: 'w-full max-w-[560px]',
    models: { current: 1 },
    props: (v) => ({
      steps: [
        { label: '파일 선택', description: 'CSV, XLSX' },
        { label: '항목 연결', description: '열과 필드 매칭', error: v.error },
        { label: '검증', description: '형식과 중복 확인' },
        { label: '등록', description: '카탈로그에 공개' }
      ]
    }),
    propsCode: () => [':steps="steps"'],
    controls: [
      { prop: 'orientation', type: 'radio', options: ['horizontal', 'vertical'], default: 'horizontal' },
      { prop: 'clickable', type: 'switch', default: false, initial: true },
      { prop: 'error', label: '2단계 오류', type: 'switch', virtual: true, default: false }
    ]
  },
  ACodeBlock: {
    component: ACodeBlock,
    width: 'w-full max-w-[560px]',
    fixed: {
      code: '{\n  "dataset": "air-quality",\n  "period": { "start": "2026-11-01", "end": "2026-11-27" },\n  "fields": ["station", "pm10", "pm25", "measuredAt"],\n  "format": "csv"\n}\n'
    },
    fixedCode: ':code="code"',
    controls: [
      { prop: 'language', type: 'text', default: '', initial: 'json' },
      { prop: 'title', type: 'text', default: '', initial: '요청 본문' },
      { prop: 'lineNumbers', type: 'switch', default: false, initial: true },
      { prop: 'copyable', type: 'switch', default: true },
      { prop: 'maxHeight', type: 'select', options: ['none', '120px'], default: 'none' }
    ]
  }
}
