import { h } from 'vue'
import { isComponentNode } from '@a2ui/web_core'
import {
  AAlert,
  ABadge,
  AButton,
  ACard,
  ACheckbox,
  AInput,
  ALineTabs,
  ARadioGroup,
  ASelect,
  ATextarea
} from '../../../../components/index.js'
import { unwrap, setterOf } from './signals.js'

// A2UI 컴포넌트 타입 → 디자인 시스템 컴포넌트 변환표.
// 각 항목은 (resolved props, renderChild, state) 를 받아 VNode 를 돌려준다.
// resolved props 는 web_core GenericBinder 가 이미 풀어 둔 값이다(바인딩, 액션 함수, 자식 노드, 검증 결과).

const BUTTON_VARIANT = { primary: 'primary', default: 'secondary', borderless: 'ghost' }

// 기본 카탈로그 justify/align 값을 Tailwind 정렬 유틸리티로 옮긴다. 간격은 토큰 스케일만 쓴다.
const JUSTIFY = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  spaceBetween: 'justify-between',
  spaceAround: 'justify-around',
  spaceEvenly: 'justify-evenly',
  stretch: 'justify-stretch'
}
const ALIGN = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' }

function children(list, renderChild) {
  return (list ?? []).filter(isComponentNode).map(renderChild)
}

function firstError(p) {
  return p.isValid === false ? p.validationErrors?.[0] : undefined
}

export const registry = {
  Column: (p, renderChild) =>
    h('div', { class: ['flex flex-col gap-4', JUSTIFY[p.justify], ALIGN[p.align]] }, children(p.children, renderChild)),

  Row: (p, renderChild) =>
    h('div', { class: ['flex flex-row gap-3', JUSTIFY[p.justify], ALIGN[p.align ?? 'center']] }, children(p.children, renderChild)),

  // 기본 카탈로그 Text 는 caption, body 두 가지다. 디자인 시스템 글자 토큰으로만 그린다.
  Text: (p) =>
    h('p', { class: p.variant === 'caption' ? 'text-sm text-text-tertiary' : 'text-base text-text-primary' }, String(unwrap(p.text) ?? '')),

  Divider: () => h('hr', { class: 'border-0 border-t border-border-default' }),

  Card: (p, renderChild) => h(ACard, { width: '100%' }, { default: () => (isComponentNode(p.child) ? renderChild(p.child) : null) }),

  Button: (p, renderChild) =>
    h(
      AButton,
      {
        variant: BUTTON_VARIANT[p.variant] ?? 'secondary',
        disabled: p.isValid === false,
        onClick: () => p.action?.()
      },
      { default: () => (isComponentNode(p.child) ? renderChild(p.child) : null) }
    ),

  TextField: (p) => {
    const common = {
      label: unwrap(p.label),
      placeholder: unwrap(p.placeholder),
      modelValue: String(unwrap(p.value) ?? ''),
      error: firstError(p),
      'onUpdate:modelValue': setterOf(p.value)
    }
    if (p.variant === 'longText') return h(ATextarea, common)
    const type = p.variant === 'number' ? 'number' : p.variant === 'obscured' ? 'password' : 'text'
    return h(AInput, { ...common, type })
  },

  CheckBox: (p) =>
    h(ACheckbox, { modelValue: Boolean(unwrap(p.value)), 'onUpdate:modelValue': setterOf(p.value) }, { default: () => unwrap(p.label) }),

  // 선택지 5개 이하 단일 선택은 RadioGroup, 그 밖은 Select (ai/choosing.md 기준)
  ChoicePicker: (p) => {
    const options = (unwrap(p.options) ?? []).map((o) => ({ value: o.value, label: String(unwrap(o.label) ?? o.value) }))
    const selected = unwrap(p.value) ?? []
    const set = setterOf(p.value)
    if (p.variant !== 'multipleSelection' && options.length <= 5) {
      return h('div', { class: 'flex flex-col gap-2' }, [
        p.label ? h('span', { class: 'text-sm font-medium text-text-primary' }, unwrap(p.label)) : null,
        h(ARadioGroup, {
          options,
          ariaLabel: unwrap(p.label),
          modelValue: selected[0] ?? null,
          'onUpdate:modelValue': (v) => set(v == null ? [] : [v])
        })
      ])
    }
    const multiple = p.variant === 'multipleSelection'
    return h(ASelect, {
      label: unwrap(p.label),
      options,
      multiple,
      error: firstError(p),
      modelValue: multiple ? selected : (selected[0] ?? ''),
      'onUpdate:modelValue': (v) => set(Array.isArray(v) ? v : [v])
    })
  },

  // 탭 패널은 렌더러가 그린다. 선택 상태는 화면 상태라 데이터 모델에 두지 않는다.
  Tabs: (p, renderChild, state) => {
    const tabs = (p.tabs ?? []).map((t, i) => ({ label: String(unwrap(t.title) ?? ''), value: String(i), child: t.child }))
    const current = state.tab ?? '0'
    const active = tabs.find((t) => t.value === current) ?? tabs[0]
    return h('div', { class: 'flex flex-col gap-4' }, [
      h(ALineTabs, { tabs, modelValue: current, 'onUpdate:modelValue': (v) => (state.tab = v) }),
      active && isComponentNode(active.child) ? renderChild(active.child) : null
    ])
  },

  Alert: (p) => h(AAlert, { variant: p.variant ?? 'info', title: unwrap(p.title), description: unwrap(p.description) }),

  Badge: (p) => h(ABadge, { tone: p.tone ?? 'default' }, { default: () => unwrap(p.text) })
}
