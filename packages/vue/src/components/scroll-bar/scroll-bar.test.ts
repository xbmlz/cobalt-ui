// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import ScrollBar from './ScrollBar.vue'

// jsdom has no ResizeObserver; ScrollBar only uses it to re-measure the view.
vi.stubGlobal('ResizeObserver', class {
  observe() {}
  unobserve() {}
  disconnect() {}
})

function mountScrollBar(props: Record<string, unknown> = {}) {
  return mount(ScrollBar, {
    props,
    slots: {
      default: '<p class="content">内容</p>',
    },
  })
}

describe('scroll bar', () => {
  it('renders the slot inside the scroll view', () => {
    const wrapper = mountScrollBar()
    expect(wrapper.find('.ud-scrollbar__view .content').exists()).toBe(true)
    expect(wrapper.find('.ud-scrollbar__view .content').text()).toBe('内容')
  })

  it('reflects the axis and native options in its classes', () => {
    const wrapper = mountScrollBar({ axis: 'both', native: true })
    const root = wrapper.find('.ud-scrollbar')
    expect(root.classes()).toContain('ud-scrollbar--both')
    expect(root.classes()).toContain('ud-scrollbar--native')
  })
})
