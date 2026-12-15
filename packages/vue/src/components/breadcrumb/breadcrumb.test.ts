// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import Breadcrumb from './Breadcrumb.vue'

// jsdom has no ResizeObserver; Breadcrumb only uses it to re-fit its items.
vi.stubGlobal('ResizeObserver', class {
  observe() {}
  unobserve() {}
  disconnect() {}
})

const items = [
  { label: '首页', href: '/' },
  { label: '组件', href: '/components' },
  { label: '面包屑' },
]

describe('breadcrumb', () => {
  it('renders every label with separators between them', () => {
    const wrapper = mount(Breadcrumb, {
      props: { items },
    })
    expect(wrapper.findAll('.ud-breadcrumb__label').map(label => label.text())).toEqual([
      '首页',
      '组件',
      '面包屑',
    ])
    expect(wrapper.findAll('.ud-breadcrumb__sep')).toHaveLength(2)
  })

  it('renders an href as a link', () => {
    const wrapper = mount(Breadcrumb, {
      props: { items },
    })
    const link = wrapper.find('a.ud-breadcrumb__link')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('/')
  })
})
