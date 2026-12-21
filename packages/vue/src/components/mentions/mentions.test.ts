// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import Mentions from './Mentions.vue'

const options = [
  { value: 'alice', label: 'Alice' },
  { value: 'bob', label: 'Bob' },
  { value: 'charlie', label: 'Charlie', disabled: true },
]

function mountMentions(props: Record<string, unknown> = {}) {
  return mount(Mentions, {
    props: {
      options,
      ...props,
    },
  })
}

async function type(field: ReturnType<ReturnType<typeof mountMentions>['find']>, value: string, caret = value.length) {
  const textarea = field.element as HTMLTextAreaElement
  textarea.value = value
  textarea.setSelectionRange(caret, caret)
  await field.trigger('input')
  await nextTick()
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('mentions', () => {
  it('opens filtered suggestions and inserts the chosen option', async () => {
    const wrapper = mountMentions()
    const field = wrapper.find('.ud-mentions__field')
    await type(field, '你好 @al')

    expect(wrapper.findAll('.ud-mentions__option')).toHaveLength(1)
    expect(wrapper.find('.ud-mentions__option').text()).toContain('Alice')
    expect(wrapper.emitted('search')?.at(-1)).toEqual(['al', '@'])

    await wrapper.find('.ud-mentions__option').trigger('pointerdown')
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['你好 @alice '])
    expect(wrapper.emitted('select')?.at(-1)?.[0]).toEqual({ value: 'alice', label: 'Alice' })
    expect(wrapper.find('.ud-mentions__menu').exists()).toBe(false)
  })

  it('supports keyboard navigation and skips disabled options', async () => {
    const wrapper = mountMentions()
    const field = wrapper.find('.ud-mentions__field')
    await type(field, '@')

    expect(wrapper.find('.ud-mentions__option').classes()).toContain('is-active')
    await field.trigger('keydown', { key: 'ArrowDown' })
    await field.trigger('keydown', { key: 'Enter' })
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['@bob '])
  })

  it('respects custom prefix, split, and disabled filtering', async () => {
    const wrapper = mountMentions({
      prefix: ['@', '#'],
      split: ':',
      filterOption: false,
    })
    const field = wrapper.find('.ud-mentions__field')
    await type(field, '请 #')

    expect(wrapper.findAll('.ud-mentions__option')).toHaveLength(3)
    expect(wrapper.emitted('search')?.at(-1)).toEqual(['', '#'])

    await type(field, '请 #zzz')
    expect(wrapper.findAll('.ud-mentions__option')).toHaveLength(3)

    await type(field, '请 #')
    await wrapper.find('.ud-mentions__option').trigger('pointerdown')
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['请 #alice:'])
    expect(wrapper.emitted('select')?.at(-1)).toEqual([
      { value: 'alice', label: 'Alice' },
      '#',
    ])
  })

  it('shows notFoundContent when no option matches', async () => {
    const wrapper = mountMentions({ notFoundContent: '没有候选' })
    const field = wrapper.find('.ud-mentions__field')
    await type(field, '请 @zzz')

    expect(wrapper.findAll('.ud-mentions__option')).toHaveLength(0)
    expect(wrapper.find('.ud-mentions__empty').text()).toBe('没有候选')
  })

  it('closes the menu on outside pointerdown and respects maxlength', async () => {
    const wrapper = mountMentions({ maxlength: 4 })
    const field = wrapper.find('.ud-mentions__field')
    await type(field, '@abcdef')

    expect((field.element as HTMLTextAreaElement).value).toBe('@abc')
    expect((field.element as HTMLTextAreaElement).value.length).toBe(4)

    await type(field, '@a')
    window.dispatchEvent(new Event('pointerdown'))
    await nextTick()
    expect(wrapper.find('.ud-mentions__menu').exists()).toBe(false)
  })
})
