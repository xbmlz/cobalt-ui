// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ProSkeleton from './ProSkeleton.vue'

describe('pro-skeleton', () => {
  it('renders a list skeleton by default', () => {
    const wrapper = mount(ProSkeleton)

    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.attributes('aria-label')).toBe('加载中')
    expect(wrapper.classes()).toContain('ud-pro-skeleton--list')
    expect(wrapper.classes()).toContain('ud-pro-skeleton--bordered')
    expect(wrapper.find('.ud-pro-skeleton__header').exists()).toBe(true)
    expect(wrapper.findAll('.ud-pro-skeleton__list-row')).toHaveLength(4)
    expect(wrapper.find('.ud-pro-skeleton__list-row .ud-skeleton--circle').exists()).toBe(true)
  })

  it('renders description rows with configurable columns and pulse state', () => {
    const wrapper = mount(ProSkeleton, {
      props: {
        type: 'descriptions',
        rows: 2,
        columns: 2,
        active: true,
      },
    })

    expect(wrapper.classes()).toContain('ud-pro-skeleton--descriptions')
    expect(wrapper.classes()).toContain('ud-pro-skeleton--active')
    expect(wrapper.attributes('style')).toContain('--ud-pro-skeleton-columns: 2')
    expect(wrapper.findAll('.ud-pro-skeleton__desc-row')).toHaveLength(2)
    expect(wrapper.findAll('.ud-pro-skeleton__desc-item')).toHaveLength(4)
  })

  it('renders result skeleton and respects display flags', () => {
    const wrapper = mount(ProSkeleton, {
      props: {
        type: 'result',
        showHeader: false,
        bordered: false,
        avatar: false,
        label: '页面加载中',
      },
    })

    expect(wrapper.classes()).toContain('ud-pro-skeleton--result')
    expect(wrapper.classes()).not.toContain('ud-pro-skeleton--bordered')
    expect(wrapper.find('.ud-pro-skeleton__result').exists()).toBe(true)
    expect(wrapper.find('.ud-pro-skeleton__header').exists()).toBe(false)
    expect(wrapper.find('.ud-pro-skeleton__result-actions').findAll('.ud-skeleton')).toHaveLength(2)
    expect(wrapper.attributes('aria-label')).toBe('页面加载中')
  })
})
