// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FormList from './FormList.vue'

describe('form list branches', () => {
  it('guards add when disabled or at max', () => {
    const disabled = mount(FormList, {
      props: { disabled: true, modelValue: [] },
    })
    ;(disabled.vm as unknown as { add: () => void }).add()
    expect(disabled.emitted('update:modelValue')).toBeUndefined()

    const full = mount(FormList, {
      props: { max: 0, modelValue: [] },
    })
    ;(full.vm as unknown as { add: () => void }).add()
    expect(full.emitted('update:modelValue')).toBeUndefined()
  })
})
