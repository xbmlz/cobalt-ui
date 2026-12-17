// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import Breadcrumb from './Breadcrumb.vue'

const mounted: Array<{ unmount: () => void }> = []

const simple = [
  { label: '首页', href: '/' },
  { label: '组件' },
  { label: '面包屑' },
]

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class {
    observe = vi.fn()
    unobserve = vi.fn()
    disconnect = vi.fn()
  })
})

afterEach(() => {
  while (mounted.length)
    mounted.pop()?.unmount()
  document.body.innerHTML = ''
  const proto = HTMLElement.prototype as unknown as Record<string, unknown>
  delete proto.scrollWidth
  delete proto.clientWidth
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('breadcrumb branches', () => {
  it('returns early from fit, place and mounted hooks without a root or tray', async () => {
    const wrapper = mount(Breadcrumb, {
      props: { items: simple },
    })
    mounted.push(wrapper)
    await nextTick()
    const vm = wrapper.vm as unknown as {
      $: { m?: Array<() => void> }
      fit: () => Promise<void>
      place: () => void
    }
    vm.place()
    const mountedHooks = [
      ...(vm.$.m ?? []),
    ]
    wrapper.unmount()
    await vm.fit()
    expect(() => mountedHooks.forEach(hook => hook())).not.toThrow()
  })

  it('abandons a stale fit loop when a newer fit starts', async () => {
    const wrapper = mount(Breadcrumb, {
      props: {
        items: [
          { label: '首页', href: '/' },
          { label: '一级' },
          { label: '二级' },
          { label: '当前' },
        ],
      },
    })
    mounted.push(wrapper)
    await new Promise(resolve => setTimeout(resolve, 0))
    const vm = wrapper.vm as unknown as { fit: () => Promise<void> }
    let triggered = false
    Object.defineProperty(HTMLElement.prototype, 'scrollWidth', {
      configurable: true,
      get: () => {
        if (!triggered) {
          triggered = true
          void vm.fit()
        }
        return 300
      },
    })
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', {
      configurable: true,
      get: () => 100,
    })
    await vm.fit()
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(wrapper.find('.ud-breadcrumb__more').exists()).toBe(true)
  })
})
