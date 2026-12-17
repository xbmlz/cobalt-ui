// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, inject, nextTick } from 'vue'
import { STEPS_KEY } from './context'
import Steps from './Steps.vue'

describe('steps branches', () => {
  it('ignores setting the same status twice for a registered item', async () => {
    const Probe = defineComponent({
      setup() {
        const steps = inject(STEPS_KEY)!
        const handle = steps.register()
        handle.setStatus('finish')
        handle.setStatus('finish')
        return () => h('span', {
          class: 'steps-probe',
        }, `${handle.id}:${steps.ids.value.length}:${Object.keys(steps.statuses.value).length}`)
      },
    })
    const wrapper = mount(Steps, {
      slots: {
        default: () => h(Probe),
      },
    })
    await nextTick()
    expect(wrapper.find('.steps-probe').text()).toBe('1:1:1')
    wrapper.unmount()
  })
})
