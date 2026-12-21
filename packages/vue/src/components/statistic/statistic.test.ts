// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Statistic from './Statistic.vue'

describe('statistic', () => {
  it('formats numbers with precision and separators', () => {
    const wrapper = mount(Statistic, {
      props: {
        title: '月度预算',
        value: 1280,
        precision: 2,
      },
    })
    expect(wrapper.find('.ud-statistic__title').text()).toBe('月度预算')
    expect(wrapper.find('.ud-statistic__value').text()).toBe('1,280.00')
  })

  it('supports custom separators, prefix, and suffix', () => {
    const wrapper = mount(Statistic, {
      props: {
        value: 1234567.8,
        precision: 2,
        groupSeparator: '.',
        decimalSeparator: ',',
        prefix: '¥',
        suffix: '元',
      },
    })
    expect(wrapper.find('.ud-statistic__prefix').text()).toBe('¥')
    expect(wrapper.find('.ud-statistic__value').text()).toBe('1.234.567,80')
    expect(wrapper.find('.ud-statistic__suffix').text()).toBe('元')
  })

  it('supports custom formatter and no numeric coercion for non-number text', () => {
    const custom = mount(Statistic, {
      props: {
        value: 1234,
        formatter: value => `${value} 分`,
      },
    })
    expect(custom.find('.ud-statistic__value').text()).toBe('1234 分')

    const text = mount(Statistic, {
      props: { value: '待定' },
    })
    expect(text.find('.ud-statistic__value').text()).toBe('待定')
  })
})
