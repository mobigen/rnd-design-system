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
