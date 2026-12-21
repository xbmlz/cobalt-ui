// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Col from './Col.vue'
import Row from './Row.vue'

function styleValue(wrapper: ReturnType<typeof mount>, name: string) {
  return (wrapper.element as HTMLElement).style.getPropertyValue(name)
}

describe('grid', () => {
  it('renders row alignment classes and gutter variables', () => {
    const wrapper = mount(Row, {
      props: {
        gutter: [16, 24],
        align: 'middle',
        justify: 'space-between',
        wrap: false,
      },
      slots: { default: '<div class="child" />' },
    })

    expect(wrapper.classes()).toEqual(expect.arrayContaining([
      'ud-row--align-middle',
      'ud-row--justify-space-between',
      'ud-row--nowrap',
    ]))
    expect(styleValue(wrapper, '--ud-row-gutter-x-base')).toBe('16px')
    expect(styleValue(wrapper, '--ud-row-gutter-y-base')).toBe('24px')
    expect(wrapper.find('.child').exists()).toBe(true)
  })

  it('supports a single horizontal gutter and responsive gutter maps', () => {
    const single = mount(Row, {
      props: { gutter: 12 },
    })
    expect(styleValue(single, '--ud-row-gutter-x-base')).toBe('12px')
    expect(styleValue(single, '--ud-row-gutter-y-base')).toBe('0px')

    const responsive = mount(Row, {
      props: {
        gutter: { xs: 8, md: 24 },
      },
    })
    expect(styleValue(responsive, '--ud-row-gutter-x-base')).toBe('')
    expect(styleValue(responsive, '--ud-row-gutter-x-xs')).toBe('8px')
    expect(styleValue(responsive, '--ud-row-gutter-x-md')).toBe('24px')
  })

  it('maps col span, offset, order, push, pull, and flex to style variables', () => {
    const wrapper = mount(Col, {
      props: {
        span: 6,
        offset: 3,
        order: 2,
        push: 3,
        pull: 12,
      },
      slots: { default: '<span>content</span>' },
    })

    expect(styleValue(wrapper, '--ud-col-width-base')).toBe('25%')
    expect(styleValue(wrapper, '--ud-col-max-width-base')).toBe('25%')
    expect(styleValue(wrapper, '--ud-col-offset-base')).toBe('12.5%')
    expect(styleValue(wrapper, '--ud-col-order-base')).toBe('2')
    expect(styleValue(wrapper, '--ud-col-push-base')).toBe('12.5%')
    expect(styleValue(wrapper, '--ud-col-pull-base')).toBe('50%')
    expect(styleValue(wrapper, '--ud-col-display-base')).toBe('block')
    expect(wrapper.text()).toContain('content')

    const flex = mount(Col, {
      props: { flex: '1 1 200px' },
    })
    expect(styleValue(flex, '--ud-col-flex-base')).toBe('1 1 200px')
    expect(styleValue(flex, '--ud-col-width-base')).toBe('auto')
    expect(styleValue(flex, '--ud-col-max-width-base')).toBe('none')
  })

  it('supports responsive col sizes and numeric shorthand', () => {
    const wrapper = mount(Col, {
      props: {
        xs: 24,
        sm: 12,
        md: {
          span: 8,
          offset: 6,
          order: 1,
          flex: '1',
        },
        lg: 0,
      },
    })

    expect(styleValue(wrapper, '--ud-col-width-base')).toBe('100%')
    expect(styleValue(wrapper, '--ud-col-width-xs')).toBe('100%')
    expect(styleValue(wrapper, '--ud-col-width-sm')).toBe('50%')
    expect(styleValue(wrapper, '--ud-col-offset-sm')).toBe('')
    expect(styleValue(wrapper, '--ud-col-width-md')).toBe('auto')
    expect(styleValue(wrapper, '--ud-col-max-width-md')).toBe('none')
    expect(styleValue(wrapper, '--ud-col-flex-md')).toBe('1')
    expect(styleValue(wrapper, '--ud-col-offset-md')).toBe('25%')
    expect(styleValue(wrapper, '--ud-col-order-md')).toBe('1')
    expect(styleValue(wrapper, '--ud-col-width-lg')).toBe('0%')
    expect(styleValue(wrapper, '--ud-col-display-lg')).toBe('none')
    expect(styleValue(wrapper, '--ud-col-flex-lg')).toBe('0 0 auto')
  })

  it('clamps spans to the 24-column range and hides span 0', () => {
    const upper = mount(Col, {
      props: { span: 30 },
    })
    expect(styleValue(upper, '--ud-col-width-base')).toBe('100%')

    const none = mount(Col, {
      props: { span: 0 },
    })
    expect(styleValue(none, '--ud-col-width-base')).toBe('0%')
    expect(styleValue(none, '--ud-col-display-base')).toBe('none')
  })
})
