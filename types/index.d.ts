/* 이 파일은 scripts/build-types.mjs 가 만든다. 직접 고치지 말고 컴포넌트나 scripts/types/ 를 고친 뒤 npm run build:types 를 실행한다 */

import type { Component, ComponentOptionsMixin, DefineComponent, EmitsToProps, PublicProps, SlotsType } from 'vue'

/* interface 를 Vue 가 받는 객체 타입으로 바꾼다 */
type Flat<T> = { [K in keyof T]: T[K] }

/* 컴포넌트 선언에 쓰는 공통 형태. Props, 이벤트, 슬롯, ref 로 부르는 메서드를 받는다 */
export type RndComponent<P, E, S, X> = DefineComponent<
  P,
  X,
  {},
  {},
  {},
  ComponentOptionsMixin,
  ComponentOptionsMixin,
  Flat<E>,
  string,
  PublicProps,
  Readonly<P> & EmitsToProps<Flat<E>>,
  {},
  SlotsType<Flat<S>>
>

/* 여러 컴포넌트가 함께 쓰는 항목 타입 */
export type RndValue = string | number

/** 선택지 (Select, Combobox, RadioGroup, SegmentedControl) */
export interface RndOption {
  value: RndValue
  label: string
  disabled?: boolean
}

/** Choice Card 의 선택지 */
export interface RndChoiceOption {
  value: RndValue
  title: string
  description?: string
  disabled?: boolean
}

/** 탭, 메뉴 막대 항목. value 가 없으면 label 을 값으로 쓴다 */
export interface RndTabItem {
  label: string
  value?: string
  disabled?: boolean
}

/** Dropdown Menu, Context Menu 항목 */
export interface RndMenuItem {
  label?: string
  /** 단축키 표시 글자 */
  kbd?: string
  icon?: Component
  disabled?: boolean
  /** 참이면 항목 대신 구분선을 그린다 (Context Menu) */
  divider?: boolean
  [key: string]: any
}

/** Command 항목 */
export interface RndCommandItem {
  label: string
  hint?: string
  icon?: Component
  disabled?: boolean
  [key: string]: any
}

/** Navigation Menu 항목. children 이 있으면 하위 메뉴를 연다 */
export interface RndNavItem {
  label: string
  value?: string
  href?: string
  disabled?: boolean
  children?: { label: string; href?: string; disabled?: boolean; [key: string]: any }[]
  [key: string]: any
}

/** Accordion 항목 */
export interface RndAccordionItem {
  title: string
  content?: string
}

/** Breadcrumb 항목. 마지막 항목이 현재 페이지다 */
export interface RndBreadcrumbItem {
  label: string
  href?: string
  [key: string]: any
}

/** Description List 한 항목 */
export interface RndDescriptionItem {
  label: string
  /** 비어 있으면(null, undefined, '') emptyText 를 보인다 */
  value?: string | number | null
  /** value 슬롯에서 항목을 고를 때 쓰는 이름 */
  key?: string
  /** 차지할 열 수. columns 보다 크면 columns 로 줄인다 */
  span?: number
}

/** Gantt 막대의 시점 표시 (평가, 마감) */
export interface RndGanttMilestone {
  /** 'YYYY-MM-DD' 또는 Date */
  date: string | Date
  label: string
}

/** Gantt 막대 한 줄 */
export interface RndGanttItem {
  id?: string | number
  label: string
  description?: string
  /** 'YYYY-MM-DD' 또는 Date */
  start: string | Date
  /** 'YYYY-MM-DD' 또는 Date */
  end: string | Date
  /** 지난 기간 막대 색. 일정이 늦어진 항목만 지정한다 */
  tone?: 'warning' | 'danger'
  milestones?: RndGanttMilestone[]
  [key: string]: any
}

/** Data Table 열 */
export interface RndTableColumn {
  key: string
  label: string
  /** grid 트랙 값 ('120px', '2fr') */
  width?: string
  align?: 'left' | 'right' | 'center'
  /** true 면 긴 글을 말줄임하지 않고 여러 줄로 줄바꿈한다 */
  wrap?: boolean
  /** true 면 열 머리를 눌러 정렬 상태를 바꾼다. 행 정렬은 호출부가 한다 */
  sortable?: boolean
}

/** Data Table 정렬 상태 */
export interface RndTableSort {
  key: string
  direction: 'asc' | 'desc'
}

/** Data Table 행. id 는 선택 상태를 구분하는 키다 */
export interface RndTableRow {
  id: RndValue
  [key: string]: any
}

/** Stepper 단계 */
export interface RndStep {
  label: string
  description?: string
  error?: boolean
}

/** Tree View 노드 */
export interface RndTreeNode {
  id: RndValue
  label: string
  children?: RndTreeNode[]
  /** 참이면 children 이 비어 있어도 펼침 화살표를 보인다. 펼칠 때 하위 항목을 불러오는 노드에 쓴다 */
  hasChildren?: boolean
  /** 참이면 펼침 화살표 자리에 스피너를 보인다 */
  loading?: boolean
  icon?: Component
  count?: number | string
  disabled?: boolean
  [key: string]: any
}

/** File Upload 에서 받지 않은 파일과 이유 */
export interface RndRejectedFile {
  file: File
  reason: 'type' | 'size' | 'count' | 'duplicate'
}

/** Side Nav 메뉴 항목 */
export interface RndSideNavItem {
  value: RndValue
  label: string
  /** @lucide/vue 아이콘 컴포넌트 */
  icon?: any
  /** 있으면 링크 주소. 없으면 기본 이동을 막는다 */
  href?: string
  /** 메뉴 끝 옅은 숫자 */
  count?: number
  /** 메뉴 끝 배지 글자("D-3"). count 보다 앞선다 */
  badge?: string
  badgeTone?: string
  /** 하위 메뉴. 있으면 이 항목은 펼침 버튼이 된다 */
  children?: RndSideNavItem[]
  [key: string]: any
}

/** Side Nav 메뉴 묶음 */
export interface RndSideNavGroup {
  group?: string
  items: RndSideNavItem[]
}

/** Side Nav 보조 링크 */
export interface RndSideNavLink {
  value: RndValue
  label: string
  icon?: any
  href?: string
  /** 참이면 새 글 점을 찍는다 */
  dot?: boolean
}

/** Side Nav 계정 줄 */
export interface RndSideNavUser {
  name: string
  role?: string
  src?: string
  initials?: string
}

/** Resource List 카드의 규모 숫자 한 칸 (행 수, 용량) */
export interface RndResourceStat {
  label: string
  value: string | number
}

/** Resource List 카드의 컬럼 미리보기 한 칸 */
export interface RndResourceField {
  name: string
  /** 값 형식. 아이콘으로 보인다. 없으면 text */
  type?: 'number' | 'text' | 'date' | 'boolean' | 'json' | 'geo'
}

/** Resource List 항목 하나 (데이터셋, 테이블, 모델, API, 파일) */
export interface RndResourceItem {
  id?: string | number
  title: string
  description?: string
  /** 자원 종류. 아이콘과 종류 글자가 정해진다. 없으면 dataset */
  type?: 'dataset' | 'table' | 'model' | 'api' | 'file'
  /** 종류 아이콘 대신 쓸 @lucide/vue 아이콘 컴포넌트 */
  icon?: any
  /** 저장 형식이나 제공 방식 (CSV, Parquet, PostgreSQL, REST) */
  format?: string
  /** 참이면 자물쇠 표시를 붙인다 */
  private?: boolean
  /** 오른쪽 위 상태 배지. tone 은 ABadge 의 tone 이다 */
  status?: { label: string; tone?: string }
  /** 규모 숫자. 2 ~ 3개 */
  stats?: RndResourceStat[]
  /** 컬럼 미리보기. maxFields 개까지 보인다 */
  fields?: RndResourceField[]
  /** 전체 컬럼 수. fields 보다 많으면 +n 으로 보인다 */
  fieldCount?: number
  owner?: { name: string; initials?: string; src?: string }
  /** 마지막 수정 시점. 화면에 그대로 보인다 ('2일 전') */
  updated?: string
  /** 주면 제목이 이 주소로 가는 링크가 된다. 없으면 open 이벤트를 낸다 */
  href?: string
  [key: string]: any
}

/** Notification List 알림 하나 */
export interface RndNotificationItem {
  id?: string | number
  /** 보낸 사람 이름 또는 알림 출처(예: 평가 일정). 굵게 보인다 */
  who: string
  /** who 뒤에 이어지는 문장 */
  text: string
  /** 언제 왔는지(예: 10분 전) */
  time?: string
  /** 사진 주소. 없으면 initials 또는 who 앞 두 글자 */
  avatar?: string
  initials?: string
  /** 대상 앞에 붙는 Lucide 아이콘 */
  icon?: any
  /** 알림 대상(과제 이름 등) */
  target?: string
  /** 대상 아래 보조 정보(번호, 상태) */
  meta?: string
  unread?: boolean
  /** 날짜 묶음 이름. groupOrder 에 있는 값 */
  group: string
  /** tabs 를 줄 때 이 알림이 속한 탭 값 */
  tab?: string
}

export interface AAccordionProps {
  items: RndAccordionItem[]
  /** 여러 항목을 동시에 열 수 있게 한다 */
  multiple?: boolean
  /** 열린 항목 인덱스 — multiple 이면 배열, 아니면 숫자(-1 은 모두 닫힘). 넘기지 않으면 내부 상태로 동작한다 */
  modelValue?: number | number[]
  /** v-model 없이 쓸 때 처음에 열어 둘 인덱스(숫자 또는 배열) */
  defaultOpen?: number | number[]
  /** 제목 앞에 주 색으로 붙일 짧은 표시(예: FAQ 의 'Q'). 화면 낭독기는 읽지 않는다 */
  marker?: string
}

export interface AAccordionEmits {
  'update:modelValue': (value: number | number[]) => void
}

export interface AAccordionSlots {
  title?: (props: { item: RndAccordionItem; index: number; open: boolean }) => any
  content?: (props: { item: RndAccordionItem; index: number }) => any
}

export interface AAccordionExposed {
}

export declare const AAccordion: RndComponent<AAccordionProps, AAccordionEmits, AAccordionSlots, AAccordionExposed>

export interface AAlertProps {
  variant?: 'info' | 'success' | 'warning' | 'danger'
  /** title 슬롯을 쓰면 생략할 수 있다 */
  title?: string
  description?: string
  /** 참이면 닫기 버튼을 그린다. 실제로 숨기는 것은 close 이벤트를 받은 호출부가 한다 */
  closable?: boolean
  closeLabel?: string
}

export interface AAlertEmits {
  close: () => void
}

export interface AAlertSlots {
  title?: (props: Record<string, never>) => any
  default?: (props: Record<string, never>) => any
}

export interface AAlertExposed {
}

export declare const AAlert: RndComponent<AAlertProps, AAlertEmits, AAlertSlots, AAlertExposed>

export interface AAlertDialogProps {
  modelValue?: boolean
  title?: string
  description?: string
  cancelText?: string
  confirmText?: string
  /** 대화상자 너비(CSS 값) */
  width?: string
  /** 확인 버튼의 AButton variant. 삭제처럼 위험한 동작에는 danger */
  confirmVariant?: 'primary' | 'danger'
  /** 참이면 확인 버튼이 처리 중 모양이 되고 취소 버튼과 Escape 닫기를 막는다. 처리가 끝날 때까지 창을 열어 두려는 것 */
  loading?: boolean
  /** false 면 확인 시 confirm 만 보내고 닫지 않는다. 비동기 처리가 끝난 뒤 호출부가 v-model 을 false 로 바꿔 닫는다 */
  closeOnConfirm?: boolean
}

export interface AAlertDialogEmits {
  'update:modelValue': (value: boolean) => void
  cancel: () => void
  confirm: () => void
}

export interface AAlertDialogSlots {
  default?: (props: Record<string, never>) => any
}

export interface AAlertDialogExposed {
}

export declare const AAlertDialog: RndComponent<AAlertDialogProps, AAlertDialogEmits, AAlertDialogSlots, AAlertDialogExposed>

export interface AAvatarProps {
  src?: string
  /** 이미지의 대체 텍스트이자, 이미지가 없을 때의 접근성 이름 */
  alt?: string
  initials?: string
  /** 이니셜 배경색. auto 는 이름(initials, 없으면 alt)에서 색을 정해 같은 사람은 늘 같은 색이 된다 */
  tone?: 'auto' | 'neutral' | 'primary' | 'blue' | 'indigo' | 'purple' | 'pink' | 'orange' | 'yellow' | 'lime' | 'teal' | 'brown'
  /** sm 28 · md 32 · lg 40 · xl 56 · 2xl 80px. xl 이상은 프로필 화면처럼 사람을 크게 보여 줄 때 쓴다 */
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
}

export interface AAvatarEmits {
}

export interface AAvatarSlots {
}

export interface AAvatarExposed {
}

export declare const AAvatar: RndComponent<AAvatarProps, AAvatarEmits, AAvatarSlots, AAvatarExposed>

export interface ABadgeProps {
  tone?: 'default' | 'success' | 'danger' | 'warning' | 'info' | 'neutral' | 'primary' | 'blue' | 'indigo' | 'purple' | 'pink' | 'orange' | 'yellow' | 'lime' | 'teal' | 'brown'
  size?: 'sm' | 'md'
}

export interface ABadgeEmits {
}

export interface ABadgeSlots {
  default?: (props: Record<string, never>) => any
}

export interface ABadgeExposed {
}

export declare const ABadge: RndComponent<ABadgeProps, ABadgeEmits, ABadgeSlots, ABadgeExposed>

export interface ABreadcrumbProps {
  /** [{ label, href }] 마지막 항목이 현재 페이지다 */
  items?: RndBreadcrumbItem[]
  /** 항목이 이보다 많으면 첫 항목과 마지막 몇 개만 두고 가운데를 접는다. 0 이면 접지 않는다 */
  maxItems?: number
  ariaLabel?: string
  expandLabel?: string
}

export interface ABreadcrumbEmits {
  select: (item: RndBreadcrumbItem, event: MouseEvent) => void
}

export interface ABreadcrumbSlots {
}

export interface ABreadcrumbExposed {
}

export declare const ABreadcrumb: RndComponent<ABreadcrumbProps, ABreadcrumbEmits, ABreadcrumbSlots, ABreadcrumbExposed>

export interface AButtonProps {
  /** outline 은 흰 면에 주 색 테두리와 글자다. primary 다음으로 중요한 동작에 쓴다. inverse 는 선택 막대, 메뉴 면처럼 어두운 면 위에 놓는 글자 버튼이다 */
  variant?: 'primary' | 'outline' | 'secondary' | 'danger' | 'ghost' | 'inverse'
  /** 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  /** 참이면 클릭을 막고 라벨 앞에 회전 아이콘을 보여준다. variant 색은 유지한다 */
  loading?: boolean
  /** 참이면 좌우 여백 없이 높이와 같은 폭의 정사각형이 된다. 접근성 이름은 호출부가 aria-label 로 준다 */
  iconOnly?: boolean
  /** form 안에서 의도치 않게 제출되지 않도록 기본은 button. 제출 버튼은 type="submit" 을 명시한다 */
  type?: 'button' | 'submit' | 'reset'
}

export interface AButtonEmits {
  click: (event: MouseEvent) => void
}

export interface AButtonSlots {
  default?: (props: Record<string, never>) => any
}

export interface AButtonExposed {
}

export declare const AButton: RndComponent<AButtonProps, AButtonEmits, AButtonSlots, AButtonExposed>

export interface ACalendarProps {
  /** 단일 선택 */
  modelValue?: Date | null
  /** 범위 선택 — 켜면 start/end 를 함께 쓴다 */
  range?: boolean
  start?: Date | null
  end?: Date | null
  /** 고를 수 있는 날짜의 하한·상한(그 날짜 포함). 범위 밖 날짜는 비활성으로 그린다 */
  min?: Date | null
  max?: Date | null
  /** CSS 너비 값 */
  width?: string
  /** 이전·다음 달 버튼의 접근성 이름 */
  prevLabel?: string
  nextLabel?: string
  /** 월·요일 이름과 날짜 읽기에 쓸 BCP 47 언어 코드(예: 'ko', 'en-US'). 비우면 html lang, 그것도 없으면 'ko' 를 쓴다 */
  locale?: string
}

export interface ACalendarEmits {
  'update:modelValue': (value: Date | null) => void
  'update:start': (value: Date | null) => void
  'update:end': (value: Date | null) => void
}

export interface ACalendarSlots {
}

export interface ACalendarExposed {
}

export declare const ACalendar: RndComponent<ACalendarProps, ACalendarEmits, ACalendarSlots, ACalendarExposed>

export interface ACardProps {
  title?: string
  description?: string
  /** CSS 너비 값. '100%' 를 주면 부모 폭을 따른다 */
  width?: string
  /** 그림자 단계. 페이지에 놓는 카드는 0 을 쓴다. 2 이상은 띄운 창처럼 보인다 */
  elevation?: 0 | 1 | 2 | 3
  footerAlign?: 'between' | 'end' | 'start'
}

export interface ACardEmits {
}

export interface ACardSlots {
  header?: (props: Record<string, never>) => any
  default?: (props: Record<string, never>) => any
  footer?: (props: Record<string, never>) => any
}

export interface ACardExposed {
}

export declare const ACard: RndComponent<ACardProps, ACardEmits, ACardSlots, ACardExposed>

export interface ACheckboxProps {
  modelValue?: boolean
  disabled?: boolean
  /** 일부만 선택된 중간 상태. 참이면 체크 대신 가로선을 보여준다 */
  indeterminate?: boolean
}

export interface ACheckboxEmits {
  'update:modelValue': (value: boolean) => void
}

export interface ACheckboxSlots {
  default?: (props: Record<string, never>) => any
}

export interface ACheckboxExposed {
}

export declare const ACheckbox: RndComponent<ACheckboxProps, ACheckboxEmits, ACheckboxSlots, ACheckboxExposed>

export interface AChoiceCardProps {
  /** 하나만 고르면 옵션의 value, multiple 이면 value 배열이다 */
  modelValue?: string | number | any[] | null
  options: RndChoiceOption[]
  ariaLabel?: string
  /** form 으로 제출할 때의 필드 이름. 지정하지 않으면 그룹마다 고유한 값이 자동 생성된다 */
  name?: string
  orientation?: 'vertical' | 'horizontal'
  /** 참이면 모든 카드가 비활성이 된다 */
  disabled?: boolean
  /** 참이면 여러 개를 고른다. v-model 은 value 배열이고 표시는 원 안의 체크다 */
  multiple?: boolean
}

export interface AChoiceCardEmits {
  'update:modelValue': (value: string | number | any[] | null) => void
}

export interface AChoiceCardSlots {
}

export interface AChoiceCardExposed {
}

export declare const AChoiceCard: RndComponent<AChoiceCardProps, AChoiceCardEmits, AChoiceCardSlots, AChoiceCardExposed>

export interface ACodeBlockProps {
  code?: string
  /** 머리줄에 보이는 언어 이름 (예: json, sql) */
  language?: string
  /** 머리줄 제목. 없으면 language 를 보인다 */
  title?: string
  lineNumbers?: boolean
  copyable?: boolean
  /** CSS 높이 값. 넘치면 세로로 스크롤한다 */
  maxHeight?: string
  copyLabel?: string
  copiedLabel?: string
}

export interface ACodeBlockEmits {
  copy: (code: string) => void
}

export interface ACodeBlockSlots {
}

export interface ACodeBlockExposed {
}

export declare const ACodeBlock: RndComponent<ACodeBlockProps, ACodeBlockEmits, ACodeBlockSlots, ACodeBlockExposed>

export interface AComboboxProps {
  modelValue?: string | number
  options: RndOption[]
  placeholder?: string
  disabled?: boolean
  /** 트리거 너비(CSS 값). 목록은 트리거 너비를 따른다 */
  width?: string
  ariaLabel?: string
  /** 트리거 높이. 목록 위 도구 줄에서 AInput, AButton 의 같은 size 와 높이를 맞춘다. 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export interface AComboboxEmits {
  'update:modelValue': (value: string | number) => void
}

export interface AComboboxSlots {
}

export interface AComboboxExposed {
}

export declare const ACombobox: RndComponent<AComboboxProps, AComboboxEmits, AComboboxSlots, AComboboxExposed>

export interface ACommandProps {
  placeholder?: string
  groupLabel?: string
  items: RndCommandItem[]
  width?: string
  limit?: number
  emptyText?: string
  /** 입력창의 접근성 이름. 없으면 placeholder 를 쓴다 */
  ariaLabel?: string
  /** 목록 최대 높이(CSS 값). 넘치면 목록 안에서 스크롤한다 */
  maxHeight?: string
}

export interface ACommandEmits {
  select: (item: RndCommandItem) => void
}

export interface ACommandSlots {
  item?: (props: { item: RndCommandItem; active: boolean }) => any
}

export interface ACommandExposed {
  focus: () => void
  reset: () => void
}

export declare const ACommand: RndComponent<ACommandProps, ACommandEmits, ACommandSlots, ACommandExposed>

export interface AContextMenuProps {
  items: RndMenuItem[]
  /** 메뉴 너비(CSS 값) */
  width?: string
}

export interface AContextMenuEmits {
  select: (item: RndMenuItem) => void
}

export interface AContextMenuSlots {
  default?: (props: Record<string, never>) => any
}

export interface AContextMenuExposed {
}

export declare const AContextMenu: RndComponent<AContextMenuProps, AContextMenuEmits, AContextMenuSlots, AContextMenuExposed>

export interface ADataTableProps {
  columns: RndTableColumn[]
  rows: RndTableRow[]
  /** 선택된 행의 id. multiple 이면 id 배열이다 */
  modelValue?: string | number | (string | number)[] | null
  /** 켜면 여러 행을 고른다. 맨 앞에 체크박스 열이 생기고 v-model 은 id 배열이 된다. selectable 이 false 면 무시한다 */
  multiple?: boolean
  /** 헤더의 전체 선택 체크박스 접근성 이름 */
  selectAllLabel?: string
  /** 행 체크박스 접근성 이름. 함수면 행을 받아 문구를 돌려준다 */
  rowSelectLabel?: string | ((row: RndTableRow) => string)
  density?: 'compact' | 'comfortable' | 'spacious'
  /** false 면 읽기 전용 표 — 행이 클릭·포커스 대상이 아니다 */
  selectable?: boolean
  /** 선택된 행을 다시 누르면 선택을 푼다(null 을 내보낸다). multiple 에서는 늘 토글이라 쓰이지 않는다 */
  deselectable?: boolean
  emptyText?: string
  /** 지금 정렬 상태 { key, direction: 'asc' | 'desc' }. null 이면 정렬 표시가 없다. 표는 rows 를 직접 정렬하지 않고 v-model:sort 로 바뀐 값만 알린다 */
  sort?: RndTableSort | null
}

export interface ADataTableEmits {
  'update:modelValue': (value: string | number | (string | number)[] | null) => void
  'update:sort': (value: RndTableSort | null) => void
}

export interface ADataTableSlots {
  [key: `header-${string}`]: (props: { column: RndTableColumn }) => any
  [key: `cell-${string}`]: (props: { row: RndTableRow; value: any }) => any
  empty?: (props: Record<string, never>) => any
}

export interface ADataTableExposed {
}

export declare const ADataTable: RndComponent<ADataTableProps, ADataTableEmits, ADataTableSlots, ADataTableExposed>

export interface ADatePickerProps {
  /** 하나의 날짜 */
  modelValue?: Date | null
  /** 켜면 시작일과 종료일을 고른다 (v-model:start, v-model:end) */
  range?: boolean
  start?: Date | null
  end?: Date | null
  min?: Date | null
  max?: Date | null
  label?: string
  ariaLabel?: string
  id?: string
  placeholder?: string
  disabled?: boolean
  error?: string
  hint?: string
  required?: boolean
  /** 참이면 값이 있을 때 지우기 버튼을 보인다 */
  clearable?: boolean
  clearLabel?: string
  /** 날짜를 글자로 바꾸는 함수. 기본은 2026-11-27 형식 */
  format?: (date: Date) => string | null
  /** 달력의 월·요일 이름에 쓸 언어 코드. ACalendar 의 locale 로 그대로 넘긴다 */
  locale?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export interface ADatePickerEmits {
  'update:modelValue': (value: Date | null) => void
  'update:start': (value: Date | null) => void
  'update:end': (value: Date | null) => void
}

export interface ADatePickerSlots {
}

export interface ADatePickerExposed {
  focus: () => void
  open: () => void
  close: () => void
}

export declare const ADatePicker: RndComponent<ADatePickerProps, ADatePickerEmits, ADatePickerSlots, ADatePickerExposed>

export interface ADescriptionListProps {
  /** { label, value, key?, span? } 배열. span 은 이 항목이 차지할 열 수다 */
  items: RndDescriptionItem[]
  /** 한 줄에 놓을 항목 수 */
  columns?: 1 | 2 | 3 | 4
  /** horizontal 은 라벨 왼쪽, 값 오른쪽. vertical 은 라벨 위, 값 아래 */
  layout?: 'horizontal' | 'vertical'
  /** 값이 비었을 때 보일 글자 */
  emptyText?: string
}

export interface ADescriptionListEmits {
}

export interface ADescriptionListSlots {
  value?: (props: { item: RndDescriptionItem }) => any
}

export interface ADescriptionListExposed {
}

export declare const ADescriptionList: RndComponent<ADescriptionListProps, ADescriptionListEmits, ADescriptionListSlots, ADescriptionListExposed>

export interface ADialogProps {
  modelValue?: boolean
  title?: string
  description?: string
  width?: string
  /** title 이 없을 때 쓰는 접근성 이름 */
  ariaLabel?: string
  /** false 면 배경 클릭·Escape 로 닫히지 않는다(닫기 버튼과 footer 의 close 는 그대로 동작) */
  closable?: boolean
  /** 오른쪽 위 닫기(X) 버튼 표시 */
  showClose?: boolean
  /** 닫기 버튼의 접근성 이름 */
  closeLabel?: string
}

export interface ADialogEmits {
  'update:modelValue': (value: boolean) => void
}

export interface ADialogSlots {
  default?: (props: Record<string, never>) => any
  footer?: (props: { close: () => void }) => any
}

export interface ADialogExposed {
}

export declare const ADialog: RndComponent<ADialogProps, ADialogEmits, ADialogSlots, ADialogExposed>

export interface ADropdownMenuProps {
  label?: string
  heading?: string
  sections: RndMenuItem[][]
  disabled?: boolean
  /** 메뉴 너비(CSS 값) */
  width?: string
  /** 트리거 크기. AButton 의 size 와 같은 값이며 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** 트리거 모양. ghost 는 테두리와 배경이 없어 위쪽 막대의 계정 메뉴처럼 다른 아이콘 버튼 옆에 둘 때 쓴다 */
  variant?: 'secondary' | 'ghost'
  /** 트리거 버튼의 접근성 이름. 트리거에 글자 없이 아이콘만 넣을 때 쓴다 */
  ariaLabel?: string
  /** 참이면 트리거가 좌우 여백 없이 높이와 같은 폭의 정사각형이 된다. 표의 행 메뉴처럼 아이콘 하나만 넣을 때 쓰고 ariaLabel 을 함께 준다 */
  iconOnly?: boolean
  /** 메뉴를 트리거의 어느 쪽 끝에 맞출지 */
  align?: 'start' | 'end'
}

export interface ADropdownMenuEmits {
  select: (item: RndMenuItem) => void
}

export interface ADropdownMenuSlots {
  trigger?: (props: Record<string, never>) => any
}

export interface ADropdownMenuExposed {
}

export declare const ADropdownMenu: RndComponent<ADropdownMenuProps, ADropdownMenuEmits, ADropdownMenuSlots, ADropdownMenuExposed>

export interface AEmptyStateProps {
  icon?: Component | null
  title?: string
  description?: string
  size?: 'sm' | 'md'
  /** 점선 테두리. 본문 빈자리를 따로 구분해야 할 때만 켠다. 카드, 표 안에서는 끈다 */
  bordered?: boolean
}

export interface AEmptyStateEmits {
}

export interface AEmptyStateSlots {
  description?: (props: Record<string, never>) => any
  default?: (props: Record<string, never>) => any
}

export interface AEmptyStateExposed {
}

export declare const AEmptyState: RndComponent<AEmptyStateProps, AEmptyStateEmits, AEmptyStateSlots, AEmptyStateExposed>

export interface AFileUploadProps {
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

export interface AFileUploadEmits {
  'update:modelValue': (value: File[]) => void
  reject: (files: RndRejectedFile[]) => void
}

export interface AFileUploadSlots {
}

export interface AFileUploadExposed {
  open: () => void
}

export declare const AFileUpload: RndComponent<AFileUploadProps, AFileUploadEmits, AFileUploadSlots, AFileUploadExposed>

export interface AFilterChipProps {
  /** outline 은 흰 면과 테두리, 고르면 옅은 주 색 면. solid 는 회색 면, 고르면 주 색으로 꽉 채운다 */
  variant?: 'outline' | 'solid'
  label: string
  count?: number | null
  active?: boolean
  disabled?: boolean
  /** true 면 한 묶음에서 하나만 고르는 칩으로 보고 role="radio" 와 aria-checked 를 쓴다. 다른 칩을 끄는 일과 radiogroup 으로 감싸는 일은 호출부가 한다 */
  radio?: boolean
}

export interface AFilterChipEmits {
  click: () => void
}

export interface AFilterChipSlots {
}

export interface AFilterChipExposed {
}

export declare const AFilterChip: RndComponent<AFilterChipProps, AFilterChipEmits, AFilterChipSlots, AFilterChipExposed>

export interface AFormFieldProps {
  label?: string
  /** 입력 요소에 붙일 id. 지정하지 않으면 자동 생성된다 */
  id?: string
  hint?: string
  /** 값이 있으면 도움말 대신 빨간 글자로 보이고 슬롯의 invalid 가 참이 된다 */
  error?: string
  required?: boolean
  disabled?: boolean
}

export interface AFormFieldEmits {
}

export interface AFormFieldSlots {
  default?: (props: { id: string; labelId: string; describedBy: string | undefined; invalid: boolean; required: boolean; disabled: boolean; attrs: Record<string, any> }) => any
}

export interface AFormFieldExposed {
}

export declare const AFormField: RndComponent<AFormFieldProps, AFormFieldEmits, AFormFieldSlots, AFormFieldExposed>

export interface AGanttProps {
  /** 막대 목록. { id, label, description, start, end, tone, milestones: [{ date, label }] }. 날짜는 'YYYY-MM-DD' 또는 Date */
  items?: RndGanttItem[]
  /** 축의 시작. 비우면 가장 이른 start 가 속한 해의 1월 1일 */
  from?: string | Date | null
  /** 축의 끝. 비우면 가장 늦은 end 가 속한 해의 다음 해 1월 1일 */
  to?: string | Date | null
  /** 오늘 선의 위치. 비우면 실제 오늘. 축 밖이면 그리지 않는다 */
  today?: string | Date | null
  /** 눈금 단위. auto 는 기간이 2년 이상이면 year, 아니면 month */
  unit?: 'auto' | 'year' | 'month'
  /** 막대 위 범례를 보일지 */
  legend?: boolean
  /** 범례에서 시점 표시(마름모)를 부르는 이름 */
  milestoneLabel?: string
  ariaLabel?: string
}

export interface AGanttEmits {
}

export interface AGanttSlots {
  label?: (props: { item: RndGanttItem }) => any
  aside?: (props: { item: RndGanttItem }) => any
}

export interface AGanttExposed {
}

export declare const AGantt: RndComponent<AGanttProps, AGanttEmits, AGanttSlots, AGanttExposed>

export interface AHoverCardProps {
  title?: string
  description?: string
  meta?: string
  /** 카드 너비(CSS 값) */
  width?: string
  placement?: 'top' | 'bottom' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  /** 나타나기까지의 지연(ms). 0 이면 바로 나타난다 */
  openDelay?: number
  /** 사라지기까지의 지연(ms). 트리거에서 카드로 마우스를 옮기는 사이 닫히지 않게 한다 */
  closeDelay?: number
}

export interface AHoverCardEmits {
}

export interface AHoverCardSlots {
  trigger?: (props: { open: boolean }) => any
  default?: (props: Record<string, never>) => any
  avatar?: (props: Record<string, never>) => any
}

export interface AHoverCardExposed {
}

export declare const AHoverCard: RndComponent<AHoverCardProps, AHoverCardEmits, AHoverCardSlots, AHoverCardExposed>

export interface AInputProps {
  modelValue?: string
  label?: string
  /** label 없이 쓸 때의 접근성 이름 */
  ariaLabel?: string
  /** 지정하지 않으면 자동 생성된다 */
  id?: string
  placeholder?: string
  disabled?: boolean
  error?: string
  /** 오류가 없을 때 입력 아래에 보이는 도움말 */
  hint?: string
  search?: boolean
  /** 참이면 값이 있을 때 오른쪽에 지우기 버튼이 생긴다 */
  clearable?: boolean
  /** 지우기 버튼의 접근성 이름 */
  clearLabel?: string
  /** 참이면 라벨 뒤에 별표를 붙이고 입력 요소에 required 를 건다 */
  required?: boolean
  type?: string
  /** outline 은 테두리, filled 는 회색으로 채운 모양. filled 는 검색창처럼 화면 위쪽에 홀로 놓이는 입력에 쓴다 */
  variant?: 'outline' | 'filled'
  /** 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export interface AInputEmits {
  'update:modelValue': (value: string) => void
  clear: () => void
}

export interface AInputSlots {
}

export interface AInputExposed {
  focus: () => void
  blur: () => void
  select: () => void
}

export declare const AInput: RndComponent<AInputProps, AInputEmits, AInputSlots, AInputExposed>

export interface ALabelProps {
  /** 연결할 입력 요소의 id */
  htmlFor?: string
  disabled?: boolean
  /** 참이면 내용 뒤에 필수 표시(별표)를 붙인다 */
  required?: boolean
}

export interface ALabelEmits {
}

export interface ALabelSlots {
  default?: (props: Record<string, never>) => any
}

export interface ALabelExposed {
}

export declare const ALabel: RndComponent<ALabelProps, ALabelEmits, ALabelSlots, ALabelExposed>

export interface ALineTabsProps {
  tabs: RndTabItem[]
  /** 선택된 탭의 value. value 가 없는 탭은 label 을 쓴다 */
  modelValue?: string | null
  /** 탭 목록의 접근성 이름. 화면에 탭 목록 제목이 따로 없을 때 준다 */
  ariaLabel?: string
}

export interface ALineTabsEmits {
  'update:modelValue': (value: string | null) => void
}

export interface ALineTabsSlots {
  default?: (props: { value: string | null }) => any
}

export interface ALineTabsExposed {
}

export declare const ALineTabs: RndComponent<ALineTabsProps, ALineTabsEmits, ALineTabsSlots, ALineTabsExposed>

export interface AMediaCardProps {
  title: string
  /** 제목 위의 작은 글자. 분류와 읽는 시간, 날짜처럼 짧게 쓴다 */
  meta?: string
  /** 제목 아래 요약. 두 줄을 넘으면 말줄임한다 */
  description?: string
  /** 주면 카드 전체가 이 주소로 가는 링크가 된다 */
  href?: string
  /** 위쪽 이미지 주소. 없으면 cover 색 면을 그린다 */
  src?: string
  /** 이미지의 대체 텍스트. 장식용 이미지면 비워 둔다 */
  alt?: string
  /** 이미지가 없을 때 위쪽 면의 색 */
  cover?: 'blue' | 'purple' | 'warm' | 'green' | 'neutral'
  /** 오른쪽 위 저장 버튼을 보인다 */
  bookmarkable?: boolean
  /** 저장 여부. v-model:bookmarked 로 쓴다 */
  bookmarked?: boolean
  /** 저장 버튼의 접근성 이름 */
  bookmarkLabel?: string
  /** CSS 너비 값. 기본은 부모 폭(격자 칸)을 채운다 */
  width?: string
}

export interface AMediaCardEmits {
  'update:bookmarked': (value: boolean) => void
}

export interface AMediaCardSlots {
  media?: (props: Record<string, never>) => any
  footer?: (props: Record<string, never>) => any
}

export interface AMediaCardExposed {
}

export declare const AMediaCard: RndComponent<AMediaCardProps, AMediaCardEmits, AMediaCardSlots, AMediaCardExposed>

export interface AMenubarProps {
  items: RndTabItem[]
  /** 활성 항목의 value. value 가 없는 항목은 label 을 쓴다 */
  modelValue?: string | null
  /** 메뉴 막대의 접근성 이름. 화면 낭독기가 무엇을 고르는 묶음인지 읽는다 */
  ariaLabel?: string
}

export interface AMenubarEmits {
  'update:modelValue': (value: string | null) => void
}

export interface AMenubarSlots {
}

export interface AMenubarExposed {
}

export declare const AMenubar: RndComponent<AMenubarProps, AMenubarEmits, AMenubarSlots, AMenubarExposed>

export interface ANavigationMenuProps {
  items: RndNavItem[]
  /** 현재 위치 — 항목(또는 하위 항목)의 value. value 가 없으면 label 을 쓴다 */
  modelValue?: string | null
  ariaLabel?: string
  /** 하위 메뉴 너비(CSS 값) */
  menuWidth?: string
}

export interface ANavigationMenuEmits {
  'update:modelValue': (value: string | null) => void
  select: (item: RndNavItem) => void
}

export interface ANavigationMenuSlots {
}

export interface ANavigationMenuExposed {
}

export declare const ANavigationMenu: RndComponent<ANavigationMenuProps, ANavigationMenuEmits, ANavigationMenuSlots, ANavigationMenuExposed>

export interface ANotificationListProps {
  /** 알림 항목. [{ id, who, text, time, avatar, initials, icon, target, meta, unread, group, tab }] */
  items: RndNotificationItem[]
  /** 날짜 묶음 순서. 항목의 group 이 이 목록에 없으면 보이지 않는다 */
  groupOrder?: string[]
  /** 알림 종류 탭. [{ value, label }]. 비우면 탭 줄을 그리지 않고 모든 항목을 보인다 */
  tabs?: { value: string; label: string }[]
  /** 선택된 탭 값(v-model:tab). 주지 않으면 첫 탭에서 시작한다 */
  tab?: string
  /** 읽지 않은 것만 보기(v-model:unread-only) */
  unreadOnly?: boolean
  /** 제목. 영역 이름으로도 읽힌다 */
  title?: string
  /** 탭 묶음 이름 */
  tabsLabel?: string
  /** 읽지 않은 것만 스위치 글자 */
  unreadOnlyLabel?: string
  /** 모두 읽음 버튼 글자 */
  readAllLabel?: string
  /** 보일 알림이 없을 때 문구 */
  emptyText?: string
  /** 읽지 않은 것만 켰는데 없을 때 문구 */
  emptyUnreadText?: string
}

export interface ANotificationListEmits {
  select: (item: RndNotificationItem) => void
  'read-all': () => void
  'update:tab': (value: string) => void
  'update:unreadOnly': (value: boolean) => void
}

export interface ANotificationListSlots {
}

export interface ANotificationListExposed {
}

export declare const ANotificationList: RndComponent<ANotificationListProps, ANotificationListEmits, ANotificationListSlots, ANotificationListExposed>

export interface ANumberInputProps {
  /** 비어 있으면 null */
  modelValue?: number | null
  min?: number | null
  max?: number | null
  step?: number
  /** 소수점 아래 자릿수. 지정하면 그 자리에서 반올림한다 */
  precision?: number | null
  /** 숫자 뒤에 붙는 단위 (예: %, 건, MB) */
  unit?: string
  align?: 'left' | 'right'
  label?: string
  ariaLabel?: string
  id?: string
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  incrementLabel?: string
  decrementLabel?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export interface ANumberInputEmits {
  'update:modelValue': (value: number | null) => void
}

export interface ANumberInputSlots {
}

export interface ANumberInputExposed {
  focus: () => void
}

export declare const ANumberInput: RndComponent<ANumberInputProps, ANumberInputEmits, ANumberInputSlots, ANumberInputExposed>

export interface APaginationProps {
  page: number
  /** 전체 페이지 수. 넘기지 않으면 total 로 계산한다 */
  pageCount?: number
  /** 전체 항목 수 — pageCount 대신 넘기면 Math.ceil(total / perPage) 로 페이지 수를 구한다 */
  total?: number
  perPage?: number
  perPageOptions?: number[]
  /** 페이지당 개수 선택 상자의 접근성 이름 */
  perPageLabel?: string
  prevLabel?: string
  nextLabel?: string
  /** 문구를 만드는 함수. 다른 언어로 바꿀 때 넘긴다 */
  perPageText?: (perPage: number) => string
  pageText?: (page: number, pageCount: number) => string
}

export interface APaginationEmits {
  'update:page': (value: number) => void
  'update:perPage': (value: number) => void
}

export interface APaginationSlots {
}

export interface APaginationExposed {
}

export declare const APagination: RndComponent<APaginationProps, APaginationEmits, APaginationSlots, APaginationExposed>

export interface APopoverProps {
  modelValue?: boolean
  panelWidth?: number
  /** 위로 펼치기로 전환하는 기준 — 패널의 대략적인 높이 */
  panelMaxHeight?: number
  /** 펼치는 방향. auto 는 위쪽 공간이 충분하면 위, 아니면 아래 */
  placement?: 'auto' | 'bottom' | 'top'
  /** 패널을 트리거의 어느 쪽 끝에 맞출지 */
  align?: 'start' | 'end'
  /** 열릴 때 패널 안으로 포커스를 옮기고 Tab 을 패널 안에 가두며, 닫힐 때 트리거로 되돌린다 */
  autoFocus?: boolean
}

export interface APopoverEmits {
  'update:modelValue': (value: boolean) => void
}

export interface APopoverSlots {
  trigger?: (props: { open: boolean; toggle: () => void; close: () => void }) => any
  content?: (props: { close: () => void }) => any
}

export interface APopoverExposed {
  updatePosition: () => void
}

export declare const APopover: RndComponent<APopoverProps, APopoverEmits, APopoverSlots, APopoverExposed>

export interface AProgressProps {
  value?: number
  max?: number
  ariaLabel?: string
  /** 진행률을 알 수 없는 상태. 참이면 value 를 무시한다 */
  indeterminate?: boolean
  /** 막대 색. 용량 경고처럼 상태를 알릴 때 success, warning, danger, info 를 쓴다 */
  tone?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

export interface AProgressEmits {
}

export interface AProgressSlots {
}

export interface AProgressExposed {
}

export declare const AProgress: RndComponent<AProgressProps, AProgressEmits, AProgressSlots, AProgressExposed>

export interface ARadioGroupProps {
  modelValue?: string | number | null
  options: RndOption[]
  ariaLabel?: string
  /** form 으로 제출할 때의 필드 이름. 지정하지 않으면 그룹마다 고유한 값이 자동 생성된다 */
  name?: string
  orientation?: 'vertical' | 'horizontal'
  /** 참이면 모든 옵션이 비활성이 된다 */
  disabled?: boolean
}

export interface ARadioGroupEmits {
  'update:modelValue': (value: string | number | null) => void
}

export interface ARadioGroupSlots {
}

export interface ARadioGroupExposed {
}

export declare const ARadioGroup: RndComponent<ARadioGroupProps, ARadioGroupEmits, ARadioGroupSlots, ARadioGroupExposed>

export interface AResourceListProps {
  /** [{ id, title, description, type, format, private, status, stats, fields, fieldCount, owner, updated, href, icon }] */
  items?: RndResourceItem[]
  /** grid 는 카드 격자, list 는 한 줄 목록이다 */
  view?: 'grid' | 'list'
  /** 카드 격자의 열 수. auto 는 카드 최소 폭(16rem)에 맞춰 화면이 넓을수록 열을 늘린다. view 가 list 면 쓰지 않는다 */
  columns?: 'auto' | 2 | 3 | 4 | 5
  /** 카드에 보이는 컬럼 수. 넘는 컬럼은 +n 으로 줄인다 */
  maxFields?: number
  /** 목록의 접근성 이름. 화면에 보이는 소제목이 없을 때 준다 */
  ariaLabel?: string
  /** items 가 비었을 때 보이는 문구 */
  emptyText?: string
}

export interface AResourceListEmits {
  open: (item: RndResourceItem) => void
}

export interface AResourceListSlots {
  actions?: (props: { item: RndResourceItem }) => any
}

export interface AResourceListExposed {
}

export declare const AResourceList: RndComponent<AResourceListProps, AResourceListEmits, AResourceListSlots, AResourceListExposed>

export interface ASegmentedControlProps {
  modelValue: string | number
  options: RndOption[]
  /** [{ value, label, disabled }] */
  ariaLabel?: string
  /** 참이면 모든 옵션이 비활성이 된다 */
  disabled?: boolean
  /** 기본 sm 은 size prop 이 없던 때의 모양(28px)과 같다 */
  size?: 'sm' | 'md'
}

export interface ASegmentedControlEmits {
  'update:modelValue': (value: string | number) => void
}

export interface ASegmentedControlSlots {
}

export interface ASegmentedControlExposed {
}

export declare const ASegmentedControl: RndComponent<ASegmentedControlProps, ASegmentedControlEmits, ASegmentedControlSlots, ASegmentedControlExposed>

export interface ASelectProps {
  /** multiple 이면 값의 배열, 아니면 문자열 */
  modelValue?: string | string[]
  /** 참이면 여러 개를 고를 수 있고 항목에 체크박스가 붙는다. 고른 뒤에도 목록이 닫히지 않는다 */
  multiple?: boolean
  /** 참이면 트리거에 바로 글자를 입력할 수 있고, 입력한 글자가 들어간 항목만 목록에 보인다 */
  searchable?: boolean
  /** 검색 결과가 없을 때의 문구 */
  emptyText?: string
  /** 태그의 삭제 버튼 접근성 이름에 붙는 말 ("서울 삭제") */
  removeLabel?: string
  label?: string
  /** label 없이 쓸 때의 접근성 이름 */
  ariaLabel?: string
  /** 지정하지 않으면 자동 생성된다 */
  id?: string
  placeholder?: string
  options?: RndOption[]
  disabled?: boolean
  error?: string
  /** 오류가 없을 때 선택 아래에 보이는 도움말 */
  hint?: string
  /** 참이면 라벨 뒤에 별표를 붙이고 필수 입력으로 표시한다 */
  required?: boolean
  /** 기본 xl 은 size prop 이 없던 때의 모양과 같다 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export interface ASelectEmits {
  'update:modelValue': (value: string | string[]) => void
}

export interface ASelectSlots {
}

export interface ASelectExposed {
  focus: () => void
}

export declare const ASelect: RndComponent<ASelectProps, ASelectEmits, ASelectSlots, ASelectExposed>

export interface ASelectionBarProps {
  count: number
  label?: string
  /** 값이 있으면 그 문구의 "선택 해제" 버튼을 슬롯 앞에 그리고, 누르면 clear 이벤트를 낸다 */
  clearLabel?: string
  /** 참이면 막대가 떠 있는 동안 컴포넌트를 놓은 자리에 막대 높이만큼 빈 공간을 둔다. 목록 맨 아래(쪽 넘기기 뒤)에 두면 가려지는 내용이 없다 */
  reserveSpace?: boolean
}

export interface ASelectionBarEmits {
  clear: () => void
}

export interface ASelectionBarSlots {
  default?: (props: Record<string, never>) => any
}

export interface ASelectionBarExposed {
}

export declare const ASelectionBar: RndComponent<ASelectionBarProps, ASelectionBarEmits, ASelectionBarSlots, ASelectionBarExposed>

export interface ASheetProps {
  modelValue?: boolean
  title?: string
  description?: string
  /** 열리는 쪽 */
  side?: 'right' | 'left'
  /** CSS 너비 값. 화면이 좁으면 화면 폭에서 48px 을 뺀 만큼까지 줄어든다 */
  width?: string
  ariaLabel?: string
  /** false 면 배경 클릭과 Escape 로 닫히지 않는다 */
  closable?: boolean
  showClose?: boolean
  closeLabel?: string
}

export interface ASheetEmits {
  'update:modelValue': (value: boolean) => void
}

export interface ASheetSlots {
  default?: (props: Record<string, never>) => any
  footer?: (props: { close: () => void }) => any
}

export interface ASheetExposed {
}

export declare const ASheet: RndComponent<ASheetProps, ASheetEmits, ASheetSlots, ASheetExposed>

export interface ASideNavProps {
  /** 메뉴 묶음. [{ group, items: [{ value, label, icon, href, count, badge, badgeTone, children }] }] */
  items: RndSideNavGroup[]
  /** 현재 위치 항목의 value. 실제 앱에서는 현재 라우트에서 계산해 넘긴다 */
  modelValue?: string | number | null
  /** 머리에 보이는 서비스나 과제 이름 */
  title?: string
  /** 머리 둘째 줄(서비스 이름, 연도 등) */
  subtitle?: string
  /** 머리 마크 아이콘(@lucide/vue 컴포넌트). 없으면 title 첫 글자를 쓴다 */
  icon?: any | null
  /** 참이면 머리가 버튼이 되고 누르면 switch 이벤트를 낸다. 과제, 워크스페이스 전환에 쓴다 */
  switchable?: boolean
  /** 머리 버튼의 접근성 이름 앞부분. "과제 전환, 현재 {title}" 로 읽힌다 */
  switchLabel?: string
  /** 값이 있으면 메뉴 위에 그 문구의 검색 버튼을 두고 누르면 search 이벤트를 낸다 */
  searchLabel?: string
  /** 검색 버튼 끝에 보이는 단축키 표시. 단축키 동작은 호출부가 만든다 */
  searchShortcut?: string
  /** 검색 단축키의 aria-keyshortcuts 값(예: Meta+K) */
  searchShortcutAria?: string
  /** 메뉴 아래 보조 링크(도움말, 새 소식). [{ value, label, icon, href, dot }] */
  links?: RndSideNavLink[]
  /** 맨 아래 계정 줄. { name, role, src, initials } */
  user?: RndSideNavUser | null
  /** 계정 줄 끝 메뉴. ADropdownMenu 의 sections 와 같은 모양 */
  userMenu?: RndMenuItem[][]
  /** 계정 메뉴 버튼의 접근성 이름 */
  userMenuLabel?: string
  /** nav 의 접근성 이름 */
  ariaLabel?: string
}

export interface ASideNavEmits {
  'update:modelValue': (value: string | number) => void
  select: (item: RndSideNavItem | RndSideNavLink, event: MouseEvent) => void
  switch: () => void
  search: () => void
  'user-select': (item: RndMenuItem) => void
}

export interface ASideNavSlots {
  header?: (props: Record<string, never>) => any
  top?: (props: Record<string, never>) => any
  footer?: (props: Record<string, never>) => any
}

export interface ASideNavExposed {
}

export declare const ASideNav: RndComponent<ASideNavProps, ASideNavEmits, ASideNavSlots, ASideNavExposed>

export interface ASkeletonProps {
  /** text 는 여러 줄 글, rect 는 이미지·카드, circle 은 아바타 자리 */
  variant?: 'text' | 'rect' | 'circle'
  /** CSS 너비 값. circle 은 이 값을 높이로도 쓴다 */
  width?: string
  /** rect 의 CSS 높이 값 */
  height?: string
  /** text 의 줄 수. 마지막 줄은 짧게 그린다 */
  lines?: number
  animated?: boolean
}

export interface ASkeletonEmits {
}

export interface ASkeletonSlots {
}

export interface ASkeletonExposed {
}

export declare const ASkeleton: RndComponent<ASkeletonProps, ASkeletonEmits, ASkeletonSlots, ASkeletonExposed>

export interface ASliderProps {
  modelValue?: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  ariaLabel?: string
  /** 참이면 오른쪽에 현재 값을 숫자로 보여준다 */
  showValue?: boolean
  /** 표시할 문자열을 만드는 함수(단위·자릿수 등). showValue 일 때만 쓰이며, 같은 글을 보조기기에도 읽어 준다 */
  formatValue?: (value: number) => string
}

export interface ASliderEmits {
  'update:modelValue': (value: number) => void
}

export interface ASliderSlots {
}

export interface ASliderExposed {
}

export declare const ASlider: RndComponent<ASliderProps, ASliderEmits, ASliderSlots, ASliderExposed>

export interface ASpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  /** 참이면 아이콘 옆에 label 글자를 보인다 */
  showLabel?: boolean
}

export interface ASpinnerEmits {
}

export interface ASpinnerSlots {
}

export interface ASpinnerExposed {
}

export declare const ASpinner: RndComponent<ASpinnerProps, ASpinnerEmits, ASpinnerSlots, ASpinnerExposed>

export interface AStepperProps {
  /** [{ label, description, error }] */
  steps?: RndStep[]
  /** 현재 단계의 순번 (0부터) */
  current?: number
  orientation?: 'horizontal' | 'vertical'
  /** 참이면 지난 단계를 눌러 되돌아갈 수 있다 */
  clickable?: boolean
  ariaLabel?: string
  goLabel?: string
  /** 보조기기에 읽히는 단계 상태 */
  statusLabels?: { complete: string; current: string; upcoming: string; error: string }
}

export interface AStepperEmits {
  'update:current': (value: number) => void
}

export interface AStepperSlots {
}

export interface AStepperExposed {
}

export declare const AStepper: RndComponent<AStepperProps, AStepperEmits, AStepperSlots, AStepperExposed>

export interface ASwitchProps {
  modelValue?: boolean
  disabled?: boolean
  /** form 으로 제출할 때의 필드 이름. 비어 있으면 제출용 input 을 만들지 않는다 */
  name?: string
  /** 켜졌을 때 제출되는 값 */
  value?: string
  /** 꺼졌을 때 제출되는 값. 지정하지 않으면 꺼졌을 때는 아무 값도 제출하지 않는다 */
  offValue?: string
}

export interface ASwitchEmits {
  'update:modelValue': (value: boolean) => void
}

export interface ASwitchSlots {
  default?: (props: Record<string, never>) => any
}

export interface ASwitchExposed {
}

export declare const ASwitch: RndComponent<ASwitchProps, ASwitchEmits, ASwitchSlots, ASwitchExposed>

export interface ATagInputProps {
  modelValue?: string[]
  /** 0 이면 제한하지 않는다. 다 차면 입력칸이 읽기 전용으로 바뀐다 */
  maxTags?: number
  /** 입력하면 태그로 끊는 글자. Enter 는 항상 끊는다 */
  separators?: string[]
  /** 참이면 같은 태그를 여러 번 넣을 수 있다 */
  allowDuplicates?: boolean
  label?: string
  ariaLabel?: string
  id?: string
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  removeLabel?: string
  /** maxTags 만큼 차서 더 넣을 수 없을 때 보조기기에 알리는 글 */
  maxReachedLabel?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export interface ATagInputEmits {
  'update:modelValue': (value: string[]) => void
}

export interface ATagInputSlots {
}

export interface ATagInputExposed {
  focus: () => void
}

export declare const ATagInput: RndComponent<ATagInputProps, ATagInputEmits, ATagInputSlots, ATagInputExposed>

export interface ATextareaProps {
  modelValue?: string
  label?: string
  /** label 없이 쓸 때의 접근성 이름 */
  ariaLabel?: string
  /** 지정하지 않으면 자동 생성된다 */
  id?: string
  placeholder?: string
  disabled?: boolean
  error?: string
  /** 오류가 없을 때 입력 아래에 보이는 도움말 */
  hint?: string
  /** 참이면 라벨 뒤에 별표를 붙이고 입력 요소에 required 를 건다 */
  required?: boolean
  /** 지정하지 않으면 브라우저 기본 줄 수를 쓴다 */
  rows?: number | string
}

export interface ATextareaEmits {
  'update:modelValue': (value: string) => void
}

export interface ATextareaSlots {
}

export interface ATextareaExposed {
  focus: () => void
}

export declare const ATextarea: RndComponent<ATextareaProps, ATextareaEmits, ATextareaSlots, ATextareaExposed>

export interface AToastProps {
  title: string
  description?: string
  actionLabel?: string
  /** default 는 아이콘 없는 기본 모양. 그 외에는 AAlert 와 같은 상태 아이콘이 왼쪽에 붙는다 */
  variant?: 'default' | 'info' | 'success' | 'warning' | 'danger'
  /** 참이면 닫기 버튼을 그린다. 실제로 숨기는 것은 close 이벤트를 받은 호출부가 한다 */
  closable?: boolean
  closeLabel?: string
  /** CSS 너비 값 */
  width?: string
}

export interface AToastEmits {
  action: () => void
  close: () => void
}

export interface AToastSlots {
  default?: (props: Record<string, never>) => any
}

export interface AToastExposed {
}

export declare const AToast: RndComponent<AToastProps, AToastEmits, AToastSlots, AToastExposed>

export interface ATooltipProps {
  text: string
  placement?: 'top' | 'bottom' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  /** 나타나기까지의 지연(ms). 0 이면 바로 나타난다 */
  delay?: number
  /** 최대 너비(CSS 값). 지정하면 그 너비에서 줄바꿈하고, 없으면 한 줄로 표시한다 */
  maxWidth?: string
}

export interface ATooltipEmits {
}

export interface ATooltipSlots {
  default?: (props: { tooltipId: string }) => any
}

export interface ATooltipExposed {
}

export declare const ATooltip: RndComponent<ATooltipProps, ATooltipEmits, ATooltipSlots, ATooltipExposed>

export interface ATreeViewProps {
  /** [{ id, label, children, hasChildren, loading, icon, count, disabled }] */
  items?: RndTreeNode[]
  /** 선택된 노드의 id */
  modelValue?: string | number | null
  /** 펼쳐진 노드의 id 목록 (v-model:expanded) */
  expanded?: RndValue[]
  /** 참이면 폴더·파일 아이콘을 보인다. 노드의 icon 이 있으면 그 아이콘을 쓴다 */
  showIcons?: boolean
  /** 참이면 줄마다 체크박스를 보인다. 상위 노드를 체크하면 하위 노드가 모두 함께 체크된다 */
  checkable?: boolean
  /** 체크된 끝 노드(자식이 없는 노드)의 id 목록 (v-model:checked). 상위 노드의 상태는 하위 노드로 정해진다 */
  checked?: RndValue[]
  /** 한 단계 들여쓰기 폭(px) */
  indent?: number
  ariaLabel?: string
  /** 노드의 loading 이 참일 때 스피너가 보조기기에 읽어 주는 글 */
  loadingLabel?: string
}

export interface ATreeViewEmits {
  'update:modelValue': (value: string | number | null) => void
  'update:expanded': (value: RndValue[]) => void
  'update:checked': (value: RndValue[]) => void
  select: (node: RndTreeNode) => void
  expand: (node: RndTreeNode) => void
}

export interface ATreeViewSlots {
  actions?: (props: { node: RndTreeNode; level: number }) => any
}

export interface ATreeViewExposed {
}

export declare const ATreeView: RndComponent<ATreeViewProps, ATreeViewEmits, ATreeViewSlots, ATreeViewExposed>
