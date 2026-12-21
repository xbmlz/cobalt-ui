// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import Affix from './Affix.vue'

function setRect(element: Element, rect: Partial<DOMRect>) {
  element.getBoundingClientRect = () => ({
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: 0,
    height: 0,
    toJSON: () => ({}),
    ...rect,
  })
}

beforeEach(() => {
  Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true })
  Object.defineProperty(window, 'innerWidth', { value: 1200, writable: true, configurable: true })
})

describe('affix', () => {
  it('becomes fixed after crossing the top offset and restores when scrolled back', async () => {
    const wrapper = mount(Affix, {
      props: { offsetTop: 16 },
      slots: { default: '<button class="affix-target">置顶</button>' },
    })

    setRect(wrapper.element, {
      top: 100,
      bottom: 140,
      left: 24,
      width: 80,
      height: 40,
    })
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(wrapper.find('.ud-affix__content').classes()).not.toContain('is-affixed')

    setRect(wrapper.element, {
      top: 0,
      bottom: 40,
      left: 24,
      width: 80,
      height: 40,
    })
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    const content = wrapper.find('.ud-affix__content')
    expect(content.classes()).toContain('is-affixed')
    expect(content.attributes('style')).toContain('top: 16px')
    expect(content.attributes('style')).toContain('left: 24px')
    expect(content.attributes('style')).toContain('width: 80px')
    expect(wrapper.element.getAttribute('style')).toContain('height: 40px')
    expect(wrapper.emitted('change')?.at(-1)).toEqual([true])

    setRect(wrapper.element, {
      top: 200,
      bottom: 240,
      left: 24,
      width: 80,
      height: 40,
    })
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(wrapper.find('.ud-affix__content').classes()).not.toContain('is-affixed')
    expect(wrapper.emitted('change')?.at(-1)).toEqual([false])
  })

  it('supports offsetBottom and custom zIndex', async () => {
    const wrapper = mount(Affix, {
      props: { offsetBottom: 20, zIndex: 50 },
      slots: { default: '<span>底部固定</span>' },
    })
    setRect(wrapper.element, {
      top: 750,
      bottom: 810,
      left: 10,
      width: 100,
      height: 60,
    })
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    const content = wrapper.find('.ud-affix__content')
    expect(content.classes()).toContain('is-affixed')
    expect(content.attributes('style')).toContain('bottom: 20px')
    expect(content.attributes('style')).toContain('z-index: 50')
  })
})
