// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Segmented from './Segmented.vue'

const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month', disabled: true },
]

describe('segmented', () => {
  it('selects the first enabled option by default and emits changes', async () => {
    const wrapper = mount(Segmented, {
      props: { options },
    })
    const items = wrapper.findAll('.ud-segmented__item')

    expect(items).toHaveLength(3)
    expect(items[0]!.attributes('aria-checked')).toBe('true')
    expect(items[1]!.attributes('aria-checked')).toBe('false')

    await items[1]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['week'])
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['week'])
  })

  it('supports controlled value and skips disabled options', async () => {
    const wrapper = mount(Segmented, {
      props: { options, modelValue: 'day' },
    })
    const items = wrapper.findAll('.ud-segmented__item')

    expect(items[0]!.attributes('aria-checked')).toBe('true')
    await items[2]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()

    await wrapper.setProps({ modelValue: 'week' })
    expect(items[1]!.attributes('aria-checked')).toBe('true')
  })

  it('moves selection with arrow keys and exposes block/vertical classes', async () => {
    const wrapper = mount(Segmented, {
      props: {
        options,
        block: true,
        vertical: true,
        size: 'lg',
      },
    })
    const items = wrapper.findAll('.ud-segmented__item')

    expect(wrapper.classes()).toEqual(expect.arrayContaining([
      'ud-segmented--block',
      'ud-segmented--vertical',
      'ud-segmented--lg',
    ]))

    await items[0]!.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['week'])
  })
})
