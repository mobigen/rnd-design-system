import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { h, reactive } from 'vue'
import configs from '../docs/.vitepress/theme/playground/configs.js'
import { buildBound, buildSlots, initialModels, initialValues } from '../docs/.vitepress/theme/playground/state.js'
import { expectNoA11yViolations } from './helpers.js'

/*
 * 모든 컴포넌트를 문서 State 절과 같은 처음 값(playground/configs.js)으로 띄워 접근성 규칙을 검사한다.
 * 문서에 보이는 모습 그대로 검사하므로, 문서 예시가 바뀌면 이 검사도 따라 바뀐다.
 * 열어야 보이는 컴포넌트(trigger)는 열린 상태로 검사한다.
 */
describe('모든 컴포넌트 접근성', () => {
  it('configs 에 컴포넌트가 빠짐없이 있다', () => {
    expect(Object.keys(configs).length).toBeGreaterThanOrEqual(50)
  })

  for (const [name, config] of Object.entries(configs)) {
    it(name, async () => {
      const values = reactive(initialValues(config))
      const models = reactive(initialModels(config))
      if (config.trigger) models.modelValue = true
      const ctx = { values, models }
      const w = mount(() => h(config.component, buildBound(config, values, models, ctx), buildSlots(config, values, ctx, config.slot)), {
        attachTo: document.body
      })
      await flushPromises()
      await expectNoA11yViolations()
      w.unmount()
    })
  }
})
