// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import TypographyLink from './TypographyLink.vue'
import TypographyParagraph from './TypographyParagraph.vue'
import TypographyText from './TypographyText.vue'
import TypographyTitle from './TypographyTitle.vue'

describe('typography', () => {
  it('renders title by level and supports semantic types', () => {
    const wrapper = mount(TypographyTitle, {
      props: { level: 2, type: 'secondary' },
      slots: { default: '章节标题' },
    })
    expect(wrapper.element.tagName).toBe('H2')
    expect(wrapper.classes()).toContain('ud-typography--h2')
    expect(wrapper.classes()).toContain('ud-typography--secondary')
    expect(wrapper.text()).toBe('章节标题')
  })

  it('renders text variants and ellipsis styles', async () => {
    const text = mount(TypographyText, {
      props: { strong: true, underline: true, code: true },
      slots: { default: '代码样式' },
    })
    expect(text.element.tagName).toBe('CODE')
    expect(text.classes()).toEqual(expect.arrayContaining([
      'ud-typography--strong',
      'ud-typography--underline',
      'ud-typography--code',
    ]))

    const paragraph = mount(TypographyParagraph, {
      props: {
        ellipsis: { rows: 3 },
      },
      slots: { default: '很长的段落内容' },
    })
    expect(paragraph.classes()).toContain('ud-typography--ellipsis-multi')
    expect(paragraph.attributes('style')).toContain('--ud-typography-clamp: 3')

    await text.setProps({ ellipsis: true })
    await nextTick()
    expect(text.classes()).toContain('ud-typography--ellipsis')
  })

  it('copies text and announces the copied state', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })
    const wrapper = mount(TypographyText, {
      props: { copyable: true },
      slots: { default: '可复制内容' },
    })
    const button = wrapper.find('.ud-typography__copy')
    expect(button.exists()).toBe(true)
    await button.trigger('click')
    await Promise.resolve()
    await nextTick()
    expect(writeText).toHaveBeenCalledWith('可复制内容')
    expect(button.attributes('aria-label')).toBe('已复制')
  })

  it('renders links and disables them without navigation', () => {
    const link = mount(TypographyLink, {
      props: { href: 'https://example.com', target: '_blank' },
      slots: { default: '查看详情' },
    })
    expect(link.element.tagName).toBe('A')
    expect(link.attributes('href')).toBe('https://example.com')
    expect(link.attributes('target')).toBe('_blank')

    const disabled = mount(TypographyLink, {
      props: { href: 'https://example.com', disabled: true },
      slots: { default: '不可点击' },
    })
    expect(disabled.element.tagName).toBe('SPAN')
    expect(disabled.attributes('href')).toBeUndefined()
    expect(disabled.attributes('aria-disabled')).toBe('true')
  })

  it('supports slots and mark/keyboard tags', () => {
    const mark = mount(TypographyText, {
      props: { mark: true },
      slots: {
        default: () => h('span', '高亮'),
      },
    })
    expect(mark.element.tagName).toBe('MARK')
    expect(mark.text()).toBe('高亮')

    const keyboard = mount(TypographyText, {
      props: { keyboard: true },
      slots: { default: 'Ctrl + K' },
    })
    expect(keyboard.element.tagName).toBe('KBD')
  })
})
