<template>
  <div v-if="config && sections.length" class="mt-5 mb-3">
    <ASegmentedControl v-model="tab" :options="TABS" aria-label="보기 방식" size="md" />
  </div>
  <div
    v-if="config && tab === 'all' && sections.length"
    class="playground-gallery my-5 flex flex-col gap-8 rounded-xl border border-border-default bg-bg-surface p-6"
  >
    <section v-for="(sec, si) in sections" :key="si" class="flex min-w-0 flex-col gap-3">
      <h3 v-if="sec.title" class="m-0! text-sm! font-semibold text-text-primary">{{ sec.title }}</h3>
      <div class="overflow-x-auto">
        <table class="gallery-table m-0! w-auto! border-collapse">
          <thead v-if="sec.cols.length > 1 && !sec.wrap">
            <tr>
              <th v-if="sec.rows.length > 1" />
              <th
                v-for="col in sec.cols"
                :key="col.label"
                class="pb-2 px-3 text-left text-2xs font-medium text-text-tertiary whitespace-nowrap"
              >
                {{ col.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in sec.rows" :key="row.label">
              <th
                v-if="sec.rows.length > 1"
                class="pr-4 py-2 text-left align-middle text-2xs font-medium text-text-tertiary whitespace-nowrap"
              >
                {{ row.label }}
              </th>
              <template v-if="sec.wrap">
                <td class="py-2">
                  <div class="flex flex-wrap items-end gap-x-4 gap-y-3">
                    <div v-for="col in sec.cols" :key="col.label" class="flex flex-col items-start gap-1.5">
                      <GalleryCell :cell="cellOf(sec, row, col)" />
                      <span v-if="!sec.slotFrom" class="text-2xs text-text-tertiary">{{ col.label }}</span>
                    </div>
                  </div>
                </td>
              </template>
              <template v-else>
                <td v-for="col in sec.cols" :key="col.label" class="px-3 py-2 align-middle">
                  <div :class="config.width || ''"><GalleryCell :cell="cellOf(sec, row, col)" /></div>
                </td>
              </template>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
  <div
    v-if="config"
    v-show="tab === 'options' || !sections.length"
    class="playground my-5 grid overflow-hidden rounded-xl border border-border-default bg-bg-surface text-base leading-normal md:grid-cols-[minmax(0,1fr)_264px]"
  >
    <div class="flex min-w-0 flex-col">
      <div class="flex min-h-60 flex-1 items-center justify-center bg-bg-canvas p-8">
        <div :class="[config.width || '', config.trigger ? 'flex flex-col items-center gap-3' : '']">
          <AButton v-if="config.trigger" variant="secondary" @click="models.modelValue = true">{{ config.trigger }}</AButton>
          <span v-if="config.note" class="text-sm text-text-tertiary">{{ config.note }}</span>
          <component :is="config.component" :key="resetKey" v-bind="bound">
            <template v-if="config.slot !== undefined" #default>{{ slotText }}</template>
            <template v-for="(fn, slotName) in slotFns" :key="slotName" #[slotName]="slotProps">
              <RenderFn :fn="fn" :slot-props="slotProps" :ctx="ctx" />
            </template>
          </component>
        </div>
      </div>
      <pre
        class="m-0 overflow-x-auto border-t border-border-default bg-bg-surface px-5 py-3.5 font-mono text-xs leading-relaxed text-text-secondary"
      ><code>{{ code }}</code></pre>
    </div>
    <div class="flex max-h-[30rem] min-h-0 flex-col border-t border-border-default md:border-t-0 md:border-l">
      <div class="flex shrink-0 items-center justify-between border-b border-border-default py-2.5 pr-3 pl-5">
        <span class="text-md font-semibold text-text-primary">옵션</span>
        <AButton variant="ghost" size="sm" @click="reset">초기화</AButton>
      </div>
      <div class="flex min-h-0 flex-col gap-5 overflow-y-auto p-5">
        <div v-if="config.slot !== undefined" class="flex flex-col gap-2">
          <span class="text-sm font-medium text-text-primary">내용</span>
          <AInput v-model="slotText" size="md" aria-label="내용" />
        </div>
        <p v-if="!config.controls.length && config.slot === undefined" class="m-0 text-sm text-text-tertiary">
          바꿀 옵션이 없습니다. 미리보기를 직접 눌러 보세요.
        </p>
        <div v-for="c in config.controls" :key="c.prop" class="flex flex-col gap-2">
          <template v-if="c.type === 'switch'">
            <div class="flex items-center justify-between gap-3">
              <span class="text-sm font-medium text-text-primary">{{ c.label ?? c.prop }}</span>
              <ASwitch v-model="values[c.prop]" :aria-label="c.prop" />
            </div>
          </template>
          <template v-else>
            <span class="text-sm font-medium text-text-primary">{{ c.label ?? c.prop }}</span>
            <ARadioGroup
              v-if="c.type === 'radio'"
              :model-value="String(values[c.prop])"
              :options="c.options.map((o) => ({ value: String(o), label: String(o) }))"
              :aria-label="c.prop"
              @update:model-value="(v) => (values[c.prop] = c.options.find((o) => String(o) === v))"
            />
            <ASelect
              v-else-if="c.type === 'select'"
              :model-value="String(values[c.prop])"
              :options="c.options.map(String)"
              size="md"
              :aria-label="c.prop"
              @update:model-value="(v) => (values[c.prop] = c.options.find((o) => String(o) === v))"
            />
            <ASlider
              v-else-if="c.type === 'number'"
              :model-value="values[c.prop] ?? c.min"
              :min="c.min"
              :max="c.max"
              show-value
              :aria-label="c.prop"
              @update:model-value="(v) => (values[c.prop] = v)"
            />
            <AInput v-else v-model="values[c.prop]" size="md" :aria-label="c.prop" />
          </template>
        </div>
      </div>
    </div>
  </div>
  <p v-if="!config" class="text-sm text-text-tertiary">"{{ name }}" 의 옵션 정의가 아직 없습니다.</p>
</template>

<script setup>
/**
 * 컴포넌트 문서의 State 절. 오른쪽 패널에서 props 를 바꾸면 왼쪽 미리보기와 아래 코드가 바로 바뀐다.
 * 옵션 패널도 디자인 시스템의 컴포넌트로 만든다. 컴포넌트별 옵션은 playground/configs.js 에 있다.
 */
import { computed, h, reactive, ref, watch } from 'vue'
import AButton from '../../../../components/AButton.vue'
import AInput from '../../../../components/AInput.vue'
import ASelect from '../../../../components/ASelect.vue'
import ASwitch from '../../../../components/ASwitch.vue'
import ARadioGroup from '../../../../components/ARadioGroup.vue'
import ASlider from '../../../../components/ASlider.vue'
import ASegmentedControl from '../../../../components/ASegmentedControl.vue'
import configs from '../playground/configs.js'

const props = defineProps({ name: { type: String, required: true } })
const config = computed(() => configs[props.name])

const initial = () => Object.fromEntries((config.value?.controls ?? []).map((c) => [c.prop, c.initial ?? c.default]))
const values = reactive(initial())
const slotText = ref(config.value?.slot ?? '')
/* v-model 로 연결되는 값들. model 은 modelValue 하나만 쓸 때의 줄임 표기다 */
const initialModels = () => {
  const c = config.value ?? {}
  return { ...('model' in c ? { modelValue: c.model } : {}), ...(c.models ?? {}) }
}
const models = reactive(initialModels())
const resetKey = ref(0)
/* 슬롯 렌더 함수와 이벤트 처리기에 넘기는 값 */
const ctx = { values, models }

/* 설정에 적은 슬롯 렌더 함수를 그대로 그리는 작은 컴포넌트 */
const RenderFn = (p) => p.fn(p.slotProps, p.ctx)
RenderFn.props = ['fn', 'slotProps', 'ctx']

function reset() {
  Object.assign(values, initial())
  Object.assign(models, initialModels())
  slotText.value = config.value?.slot ?? ''
  resetKey.value++
}

/* 값의 형태가 옵션에 따라 달라지는 컴포넌트(여러 개 선택 등)는 옵션이 바뀔 때 값을 맞는 형태로 되돌린다 */
watch(
  () => config.value?.modelFor?.(values),
  (next, prev) => {
    if (JSON.stringify(next) !== JSON.stringify(prev)) models.modelValue = next
  }
)

/* slots 는 객체이거나, 옵션 값에 따라 슬롯 구성이 달라질 때는 (values) => 객체 인 함수다 */
const slotFns = computed(() => {
  const s = config.value?.slots
  return (typeof s === 'function' ? s(values) : s) ?? {}
})

/* 옵션 값(values)과 v-model 값(models)으로 컴포넌트에 넘길 props 를 만든다. 전체 보기의 칸도 같은 방식으로 만든다 */
function buildBound(vals, mods, context) {
  const out = { ...(config.value.fixed ?? {}) }
  for (const c of config.value.controls) {
    if (!c.virtual && vals[c.prop] !== null && vals[c.prop] !== undefined) out[c.prop] = vals[c.prop]
  }
  Object.assign(out, config.value.props?.(vals) ?? {})
  for (const key of Object.keys(mods)) {
    out[key] = mods[key]
    out[`onUpdate:${key}`] = (v) => (mods[key] = v)
  }
  for (const [event, handler] of Object.entries(config.value.on ?? {})) {
    out[`on${event[0].toUpperCase()}${event.slice(1)}`] = (...args) => handler(context, ...args)
  }
  return out
}

const bound = computed(() => buildBound(values, models, ctx))

/* 전체 보기. config.gallery 는 절(section) 배열이다.
   절: { title, cols, rows, wrap, slotFrom }
   cols, rows 는 옵션 이름(예: 'variant')이면 그 옵션의 값을 모두 펼치고, 배열이면 [{ label, values, models }] 를 그대로 쓴다.
   wrap 이면 열을 표 대신 줄바꿈 목록으로 그린다. slotFrom 이 있으면 그 옵션 값을 기본 슬롯 글자로 쓴다 */
const TABS = [
  { value: 'all', label: '전체 보기' },
  { value: 'options', label: '옵션' }
]
const tab = ref('all')

function axis(spec) {
  if (!spec) return [{ label: '', values: {} }]
  if (Array.isArray(spec)) return spec
  const control = config.value.controls.find((c) => c.prop === spec)
  return (control?.options ?? []).map((o) => ({ label: String(o), values: { [spec]: o } }))
}

const sections = computed(() => (config.value?.gallery ?? []).map((sec) => ({ ...sec, cols: axis(sec.cols), rows: axis(sec.rows) })))

function cellOf(sec, row, col) {
  const vals = { ...initial(), ...row.values, ...col.values }
  const mods = reactive({ ...initialModels(), ...(row.models ?? {}), ...(col.models ?? {}) })
  const text = sec.slotFrom ? String(vals[sec.slotFrom]) : config.value.slot
  return { vals, mods, text }
}

/* 전체 보기의 칸 하나. 옵션 탭의 미리보기와 같은 규칙으로 그린다 */
const GalleryCell = (p) => {
  const { vals, mods, text } = p.cell
  const context = { values: vals, models: mods }
  const s = config.value.slots
  const fns = (typeof s === 'function' ? s(vals) : s) ?? {}
  const slots = {}
  if (config.value.slot !== undefined) slots.default = () => text
  for (const [name, fn] of Object.entries(fns)) slots[name] = (slotProps) => fn(slotProps, context)
  return h(config.value.component, buildBound(vals, mods, context), slots)
}
GalleryCell.props = ['cell']

const kebab = (s) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())

/* 기본값과 다른 옵션만 코드에 적는다 */
const code = computed(() => {
  const c = config.value
  const attrs = []
  for (const key of Object.keys(models)) attrs.push(key === 'modelValue' ? 'v-model="value"' : `v-model:${kebab(key)}="${key}"`)
  if (c.fixedCode) attrs.push(c.fixedCode)
  for (const ctl of c.controls) {
    const v = values[ctl.prop]
    if (ctl.virtual || v === ctl.default || v === null || v === undefined) continue
    const name = kebab(ctl.prop)
    if (typeof v === 'boolean') attrs.push(v ? name : `:${name}="false"`)
    else if (typeof v === 'number') attrs.push(`:${name}="${v}"`)
    else attrs.push(`${name}="${v}"`)
  }
  attrs.push(...(c.propsCode?.(values) ?? []))
  const slotCode = typeof c.slotCode === 'function' ? c.slotCode(values) : c.slotCode
  const open = `<${props.name}${attrs.length ? ' ' + attrs.join(' ') : ''}`
  if (slotCode) return `${open}>\n${slotCode}\n</${props.name}>`
  return c.slot !== undefined ? `${open}>${slotText.value}</${props.name}>` : `${open} />`
})
</script>
