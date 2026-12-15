// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import Spin from './Spin.vue'

afterEach(() => {
  vi.useRealTimers()
})

describe('spin', () => {
  it('renders the ring with the status role while spinning', () => {
    const wrapper = mount(Spin, {
      props: { spinning: true },
    })
    expect(wrapper.find('[role="status"]').exists()).toBe(true)
    expect(wrapper.find('.ud-spin__ring').exists()).toBe(true)
    expect(wrapper.find('[role="status"]').attributes('aria-label')).toBeTruthy()
  })

  it('renders the tip below the ring', () => {
    const wrapper = mount(Spin, {
      props: { spinning: true, tip: '加载中' },
    })
    expect(wrapper.find('.ud-spin__tip').text()).toBe('加载中')
  })

  it('waits for the delay before showing', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Spin, {
      props: { spinning: true, delay: 300 },
    })
    expect(wrapper.find('.ud-spin__ring').exists()).toBe(false)
    await vi.advanceTimersByTimeAsync(350)
    await nextTick()
    expect(wrapper.find('.ud-spin__ring').exists()).toBe(true)
  })
})
