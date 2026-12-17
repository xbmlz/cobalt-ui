// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import Avatar from './Avatar.vue'
import AvatarGroup from './AvatarGroup.vue'

const mounted: Array<{ unmount: () => void }> = []

afterEach(() => {
  while (mounted.length)
    mounted.pop()?.unmount()
  document.body.innerHTML = ''
})

describe('avatar group branches', () => {
  it('handles missing metadata, fallback hosts and an unmounted layout', async () => {
    const wrapper = mount(AvatarGroup, {
      props: { max: 1, size: 24 },
      slots: {
        default: () => [
          h(Avatar, { key: 'named', name: '张三' }),
          h(Avatar, { key: 'src', src: 'https://example.com/a.png' }),
          h(Avatar, { key: 'plain', kind: 'app' }),
        ],
      },
    })
    mounted.push(wrapper)
    await nextTick()
    expect(wrapper.find('.ud-avatar-group__more').text()).toBe('+2')

    const avatars = wrapper.findAll('.ud-avatar')
    const target = avatars[1]!.element as HTMLElement
    Object.defineProperty(target, 'closest', {
      configurable: true,
      value: () => null,
    })
    await wrapper.setProps({ max: 0 })
    expect(target.hidden).toBe(true)
    expect(wrapper.find('.ud-avatar-group__more').text()).toBe('+3')

    const vm = wrapper.vm as unknown as { layout: () => void }
    wrapper.unmount()
    expect(() => vm.layout()).not.toThrow()
  })
})
