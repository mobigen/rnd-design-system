/**
 * playground/configs.js 의 설정 하나로 실제 컴포넌트에 넘길 값을 만드는 함수들.
 * 컴포넌트 문서의 옵션 패널(Playground.vue)과 All Components 의 카드 썸네일(ComponentPreview.vue)이
 * 같은 규칙으로 그려지도록 한곳에 둔다.
 */

/* 옵션의 처음 값. initial 이 있으면 그것을, 없으면 default 를 쓴다 */
export const initialValues = (config) => Object.fromEntries((config?.controls ?? []).map((c) => [c.prop, c.initial ?? c.default]))

/* v-model 로 연결되는 값들. model 은 modelValue 하나만 쓸 때의 줄임 표기다 */
export const initialModels = (config) => {
  const c = config ?? {}
  return { ...('model' in c ? { modelValue: c.model } : {}), ...(c.models ?? {}) }
}

/* 옵션 값(values)과 v-model 값(models)으로 컴포넌트에 넘길 props 를 만든다 */
export function buildBound(config, vals, mods, context) {
  const out = { ...(config.fixed ?? {}) }
  for (const c of config.controls) {
    if (!c.virtual && vals[c.prop] !== null && vals[c.prop] !== undefined) out[c.prop] = vals[c.prop]
  }
  Object.assign(out, config.props?.(vals) ?? {})
  for (const key of Object.keys(mods)) {
    out[key] = mods[key]
    out[`onUpdate:${key}`] = (v) => (mods[key] = v)
  }
  for (const [event, handler] of Object.entries(config.on ?? {})) {
    out[`on${event[0].toUpperCase()}${event.slice(1)}`] = (...args) => handler(context, ...args)
  }
  return out
}

/* 슬롯 렌더 함수 묶음. slots 는 객체이거나, 옵션 값에 따라 구성이 달라질 때는 (values) => 객체 인 함수다 */
export function buildSlots(config, vals, context, text) {
  const s = config.slots
  const fns = (typeof s === 'function' ? s(vals) : s) ?? {}
  const slots = {}
  if (config.slot !== undefined) slots.default = () => text
  for (const [name, fn] of Object.entries(fns)) slots[name] = (slotProps) => fn(slotProps, context)
  return slots
}
