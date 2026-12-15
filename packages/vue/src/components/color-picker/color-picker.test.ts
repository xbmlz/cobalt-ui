// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import ColorPicker from './ColorPicker.vue'

afterEach(() => {
  document.body.innerHTML = ''
})

function mountPicker(props: Record<string, unknown> = {}) {
  return mount(ColorPicker, {
    props: {
      modelValue: '#1456F0',
      ...props,
    },
  })
}

describe('color picker', () => {
  it('renders the chosen colour on the trigger', () => {
    const wrapper = mountPicker()
    const trigger = wrapper.find('.ud-color-picker__trigger')
    expect(trigger.exists()).toBe(true)
    expect(wrapper.find('.ud-color-picker__text').text()).toContain('#1456f0')
  })

  it('opens the panel when the trigger is clicked', async () => {
    const wrapper = mountPicker()
    expect(document.body.querySelector('.ud-color-picker__panel')).toBeNull()
    await wrapper.find('.ud-color-picker__trigger').trigger('click')
    await nextTick()
    await nextTick()
    expect(document.body.querySelector('.ud-color-picker__panel')).toBeTruthy()
  })
})
