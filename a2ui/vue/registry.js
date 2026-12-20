import { h } from 'vue'
import { isComponentNode, isWritable, ResolvedBinding } from '@a2ui/web_core'
import {
  AAlert,
  ABadge,
  ACard,
  ACheckbox,
  ADataTable,
  ADatePicker,
  AFormField,
  AInput,
  ALineTabs,
  ARadioGroup,
  ASelect,
  ASlider,
  ASwitch,
  ATextarea
} from '../../components/index.js'
import A2uiText from './primitives/A2uiText.vue'
import A2uiStack from './primitives/A2uiStack.vue'
import A2uiDivider from './primitives/A2uiDivider.vue'
import A2uiButtonLabel from './primitives/A2uiButtonLabel.vue'
import A2uiButton from './primitives/A2uiButton.vue'
import A2uiModal from './primitives/A2uiModal.vue'
import { unwrap, setterOf } from './signals.js'

// A2UI 컴포넌트 타입 → 디자인 시스템 컴포넌트 변환표. a2ui/core/catalog.js 의 목록과 항상 같아야 한다.
//
// 각 항목은 (p, ctx) 를 받아 VNode 를 돌려준다.
// - p: web_core 가 해석한 props. 바인딩은 ResolvedBinding, action 은 함수, 자식은 노드, 검증 결과는 isValid/validationErrors
// - ctx.renderChild(node): 자식 노드 그리기
// - ctx.key: 이 노드의 화면 상태 키 (surfaceState.stateKey)
// - ctx.state: surface 화면 상태 (touched, ui)

const BUTTON_VARIANT = { primary: 'primary', default: 'secondary', borderless: 'ghost', danger: 'danger' }

function renderChildren(list, ctx) {
  return (list ?? []).filter(isComponentNode).map(ctx.renderChild)
}

function renderOne(child, ctx) {
  return isComponentNode(child) ? ctx.renderChild(child) : null
}

// 만진 입력에만 첫 번째 검증 오류를 보여 준다
function visibleError(p, ctx) {
  if (p.isValid !== false || !ctx.state?.touched.has(ctx.key)) return undefined
  return p.validationErrors?.[0]
}

// 슬롯이나 컴포넌트가 이미 단 aria-describedby 와 @accessibility 설명을 합친다
function joinIds(...ids) {
  return ids.filter(Boolean).join(' ') || undefined
}

// 날짜 문자열("2026-12-24")과 Date 를 오간다. new Date("2026-12-24") 는 UTC 자정으로 읽혀
// 시간대에 따라 하루가 밀리므로 연, 월, 일을 나눠 현지 날짜로 만든다
function toDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value ?? ''))
  return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : null
}
function fromDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function touch(ctx) {
  ctx.state?.touched.add(ctx.key)
}

export const registry = {
  Column: (p, ctx) => h(A2uiStack, { direction: 'column', justify: p.justify, align: p.align }, () => renderChildren(p.children, ctx)),

  Row: (p, ctx) => h(A2uiStack, { direction: 'row', justify: p.justify, align: p.align }, () => renderChildren(p.children, ctx)),

  Text: (p) => h(A2uiText, { text: String(unwrap(p.text) ?? ''), variant: p.variant }),

  Divider: (p) => h(A2uiDivider, { axis: p.axis }),

  Card: (p, ctx) =>
    h(ACard, { width: '100%', title: unwrap(p.title), description: unwrap(p.description) }, { default: () => renderOne(p.child, ctx) }),

  // 버튼 자신의 @checks 가 실패하면 누를 수 없다(스펙). 라벨은 자식 Text 가 그린다.
  // confirm 이 있으면 A2uiButton 이 확인 창을 거쳐 action 을 보낸다.
  Button: (p, ctx) =>
    h(
      A2uiButton,
      {
        variant: BUTTON_VARIANT[p.variant] ?? 'secondary',
        disabled: p.isValid === false,
        loading: Boolean(unwrap(p.loading)),
        confirm: p.confirm
          ? {
              title: String(unwrap(p.confirm.title) ?? ''),
              description: p.confirm.description == null ? undefined : String(unwrap(p.confirm.description)),
              confirmLabel: p.confirm.confirmLabel
            }
          : null,
        onAction: () => p.action?.(),
        ...ctx.a11y
      },
      { default: () => h(A2uiButtonLabel, null, () => renderOne(p.child, ctx)) }
    ),

  // 입력 칸을 벗어날 때 touched 로 표시한다. 그 전에는 오류를 보여 주지 않는다.
  TextField: (p, ctx) => {
    const common = {
      label: unwrap(p.label),
      placeholder: unwrap(p.placeholder),
      modelValue: String(unwrap(p.value) ?? ''),
      error: visibleError(p, ctx),
      'onUpdate:modelValue': setterOf(p.value),
      ...ctx.a11y
    }
    const field =
      p.variant === 'longText'
        ? h(ATextarea, common)
        : h(AInput, { ...common, type: p.variant === 'number' ? 'number' : p.variant === 'obscured' ? 'password' : 'text' })
    return h('div', { class: 'contents', onFocusout: () => touch(ctx) }, [field])
  },

  // 동의 체크처럼 @checks 가 붙는 경우가 많다. 오류 문구를 보이도록 AFormField 로 감싸고 슬롯 attrs 를 체크박스에 붙인다
  CheckBox: (p, ctx) =>
    h(
      AFormField,
      { error: visibleError(p, ctx) },
      {
        default: ({ attrs }) =>
          h(
            ACheckbox,
            {
              ...attrs,
              ...ctx.a11y,
              'aria-describedby': joinIds(attrs['aria-describedby'], ctx.a11y['aria-describedby']),
              modelValue: Boolean(unwrap(p.value)),
              'onUpdate:modelValue': (v) => {
                touch(ctx)
                setterOf(p.value)(v)
              }
            },
            { default: () => unwrap(p.label) }
          )
      }
    ),

  // 단일 선택이고 선택지가 5개 이하면 ARadioGroup, 그 밖은 ASelect (ai/choosing.md 기준)
  ChoicePicker: (p, ctx) => {
    const options = (p.options ?? []).map((o) => ({ value: o.value, label: String(unwrap(o.label) ?? o.value) }))
    const selected = unwrap(p.value) ?? []
    const set = (next) => {
      touch(ctx)
      setterOf(p.value)(next)
    }
    const label = unwrap(p.label)
    if (p.variant !== 'multipleSelection' && options.length <= 5) {
      // ARadioGroup 에는 label, error prop 이 없다(디자인 시스템 공백). 직접 빨간 글자를 그리지 않도록
      // AFormField 로 감싸고, 슬롯 attrs 와 aria-labelledby 를 radiogroup 에 붙인다(ai/components/AFormField.md 규칙).
      return h(
        AFormField,
        { label, error: visibleError(p, ctx) },
        {
          default: ({ attrs, labelId }) =>
            h(ARadioGroup, {
              ...attrs,
              ...ctx.a11y,
              'aria-describedby': joinIds(attrs['aria-describedby'], ctx.a11y['aria-describedby']),
              // 명시한 접근성 라벨이 있으면 화면 라벨보다 우선한다(aria-labelledby 가 aria-label 보다 우선하므로 뺀다)
              'aria-labelledby': label && !ctx.a11y['aria-label'] ? labelId : undefined,
              options,
              modelValue: selected[0] ?? null,
              'onUpdate:modelValue': (v) => set(v == null ? [] : [v])
            })
        }
      )
    }
    const multiple = p.variant === 'multipleSelection'
    return h(ASelect, {
      label,
      options,
      multiple,
      error: visibleError(p, ctx),
      modelValue: multiple ? selected : (selected[0] ?? ''),
      'onUpdate:modelValue': (v) => set(Array.isArray(v) ? v : [v]),
      ...ctx.a11y
    })
  },

  // 탭 패널은 렌더러가 그린다. 선택 상태는 화면 상태라 데이터 모델에 두지 않고 surface 화면 상태에 둔다.
  Tabs: (p, ctx) => {
    const tabs = (p.tabs ?? []).map((t, i) => ({ label: String(unwrap(t.title) ?? ''), value: String(i), child: t.child }))
    const current = ctx.state?.ui.get(ctx.key) ?? '0'
    const active = tabs.find((t) => t.value === current) ?? tabs[0]
    return h('div', { class: 'flex flex-col gap-4' }, [
      h(ALineTabs, {
        tabs: tabs.map(({ label, value }) => ({ label, value })),
        modelValue: active?.value ?? null,
        'onUpdate:modelValue': (v) => ctx.state?.ui.set(ctx.key, v)
      }),
      active ? renderOne(active.child, ctx) : null
    ])
  },

  Alert: (p) => h(AAlert, { variant: p.variant ?? 'info', title: unwrap(p.title), description: unwrap(p.description) }),

  // Column 은 자식을 가로로 늘린다(items-stretch). 배지가 한 줄 막대처럼 늘어나지 않게 글자 너비로 둔다.
  Badge: (p) => h(ABadge, { tone: p.tone ?? 'default', class: 'w-fit' }, { default: () => unwrap(p.text) }),

  // 즉시 적용 설정. 라벨은 ASwitch 기본 슬롯에 넣는다(label prop 이 없다)
  Switch: (p) =>
    h(ASwitch, { modelValue: Boolean(unwrap(p.value)), 'onUpdate:modelValue': setterOf(p.value) }, { default: () => unwrap(p.label) }),

  // 날짜만이면 ADatePicker. 시간이 들어가면 디자인 시스템에 시간 입력이 없어 브라우저 기본 입력(time, datetime-local)을
  // AInput 으로 그린다(Basic Catalog 가이드도 기본 입력을 권한다). 값은 ISO 형식 문자열 그대로 데이터 모델에 쓴다.
  DateTimeInput: (p, ctx) => {
    const label = unwrap(p.label)
    const value = String(unwrap(p.value) ?? '')
    const set = (next) => {
      touch(ctx)
      setterOf(p.value)(next)
    }
    if (!p.enableTime) {
      return h(ADatePicker, {
        label,
        modelValue: toDate(value),
        min: toDate(unwrap(p.min)) ?? undefined,
        max: toDate(unwrap(p.max)) ?? undefined,
        error: visibleError(p, ctx),
        clearable: true,
        'onUpdate:modelValue': (d) => set(fromDate(d)),
        ...ctx.a11y
      })
    }
    return h(AInput, {
      label,
      type: p.enableDate ? 'datetime-local' : 'time',
      modelValue: value,
      min: unwrap(p.min) || undefined,
      max: unwrap(p.max) || undefined,
      error: visibleError(p, ctx),
      'onUpdate:modelValue': set,
      ...ctx.a11y
    })
  },

  // ASlider 에는 라벨과 오류 표시가 없어 AFormField 로 감싸고, 라벨 글을 range 의 접근성 이름으로도 준다.
  // steps 는 구간 수(스펙)라 ASlider 의 step(한 칸 크기)으로 바꾼다. 없으면 정수 범위는 1, 좁은 범위는 100칸으로 나눈다.
  Slider: (p, ctx) => {
    const label = unwrap(p.label)
    const min = p.min ?? 0
    const max = p.max
    const range = max - min
    const step = p.steps ? range / p.steps : Number.isInteger(min) && Number.isInteger(max) && range >= 10 ? 1 : range / 100
    const raw = Number(unwrap(p.value))
    return h(
      AFormField,
      { label, error: visibleError(p, ctx) },
      {
        default: () =>
          h(ASlider, {
            modelValue: Number.isFinite(raw) ? raw : min,
            min,
            max,
            step,
            showValue: true,
            ariaLabel: ctx.a11y['aria-label'] ?? label ?? undefined,
            'aria-describedby': ctx.a11y['aria-describedby'],
            'onUpdate:modelValue': (v) => {
              touch(ctx)
              setterOf(p.value)(v)
            }
          })
      }
    )
  },

  // trigger 만 화면에 두고, 누르면 content 를 창으로 띄운다(A2uiModal)
  Modal: (p, ctx) =>
    h(
      A2uiModal,
      { title: String(unwrap(p.title) ?? ''), ariaLabel: ctx.a11y['aria-label'] ?? '' },
      { trigger: () => renderOne(p.trigger, ctx), content: () => renderOne(p.content, ctx) }
    ),

  // 행 객체의 rowKey 를 ADataTable 이 요구하는 id 로 옮긴다. 셀은 값을 글자로만 보인다.
  // selection 이 쓰기 가능한 바인딩일 때만 행을 고를 수 있다(리터럴이면 바꿔도 반영할 곳이 없다).
  DataTable: (p) => {
    const rowKey = p.rowKey ?? 'id'
    const raw = unwrap(p.rows)
    const rows = (Array.isArray(raw) ? raw : []).filter((r) => r && typeof r === 'object').map((r, i) => ({ ...r, id: r[rowKey] ?? i }))
    const selectable = p.selection instanceof ResolvedBinding && isWritable(p.selection)
    return h(ADataTable, {
      columns: (p.columns ?? []).map(({ key, label, align }) => ({ key, label, align })),
      rows,
      selectable,
      deselectable: selectable,
      modelValue: selectable ? unwrap(p.selection) || null : null,
      emptyText: unwrap(p.emptyText) ?? '표시할 항목이 없습니다.',
      // 선택을 풀면 ADataTable 은 null 을 낸다. required 검사가 null 에 오류를 내므로 '' 로 바꿔 쓴다
      'onUpdate:modelValue': (v) => setterOf(p.selection)(v ?? '')
    })
  }
}
