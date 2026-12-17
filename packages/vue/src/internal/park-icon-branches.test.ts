// @vitest-environment jsdom
import { Check } from '@icon-park/vue-next'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ParkIcon from './park-icon.vue'

describe('park icon branches', () => {
  it('guards paint and unmount rendering when the host is missing', () => {
    const wrapper = mount(ParkIcon, {
      props: {
        icon: Check,
        theme: 'filled',
        size: 16,
        fill: 'red',
      },
    })
    expect(wrapper.find('.ud-park svg').exists()).toBe(true)
    const vm = wrapper.vm as unknown as {
      $: { bum?: Array<() => void> }
      paint: () => void
    }
    const beforeUnmountHooks = [
      ...(vm.$.bum ?? []),
    ]
    wrapper.unmount()
    expect(() => vm.paint()).not.toThrow()
    expect(() => beforeUnmountHooks.forEach(hook => hook())).not.toThrow()
  })
})
