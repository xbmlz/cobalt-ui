// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Rate from './Rate.vue'

function mountRate(props: Record<string, unknown> = {}) {
  return mount(Rate, {
    props: {
      modelValue: 0,
      ...props,
    },
  })
}

describe('rate', () => {
  it('writes the clicked star value', async () => {
    const wrapper = mountRate({ count: 5 })
    const items = wrapper.findAll('.ud-rate__item')
    expect(items).toHaveLength(5)
    await items[2]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([3])
  })

  it('ignores clicks when disabled', async () => {
    const wrapper = mountRate({ disabled: true })
    await wrapper.findAll('.ud-rate__item')[2]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('marks the selected stars', () => {
    const wrapper = mountRate({ modelValue: 3 })
    const items = wrapper.findAll('.ud-rate__item')
    expect(items[2]!.attributes('aria-checked')).toBe('true')
    expect(items[3]!.attributes('aria-checked')).toBe('false')
  })
})
