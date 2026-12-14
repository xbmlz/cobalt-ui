// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import Input from './Input.vue'

describe('input', () => {
  it('writes typed text through the model', async () => {
    const wrapper = mount(Input, {
      props: {
        modelValue: '',
      },
    })
    const field = wrapper.find('input')
    await field.setValue('你好')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['你好'])
    expect((field.element as HTMLInputElement).value).toBe('你好')
  })

  it('shows the clear button only with a value and clears it', async () => {
    const wrapper = mount(Input, {
      props: {
        modelValue: '',
        clearable: true,
      },
    })
    expect(wrapper.find('.ud-input__clear').exists()).toBe(false)
    await wrapper.setProps({
      modelValue: '内容',
    })
    await nextTick()
    const clear = wrapper.find('.ud-input__clear')
    expect(clear.exists()).toBe(true)
    await clear.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
  })
})
