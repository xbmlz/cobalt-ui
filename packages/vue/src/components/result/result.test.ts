// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import Result from './Result.vue'

describe('result', () => {
  it('renders status, title, and subtitle', () => {
    const wrapper = mount(Result, {
      props: {
        status: 'success',
        title: '提交成功',
        subTitle: '我们会在 24 小时内处理',
      },
    })
    expect(wrapper.classes()).toContain('ud-result--success')
    expect(wrapper.find('.ud-result__title').text()).toBe('提交成功')
    expect(wrapper.find('.ud-result__subtitle').text()).toBe('我们会在 24 小时内处理')
  })

  it('renders numeric status codes and custom icon slot', () => {
    const code = mount(Result, {
      props: { status: '404', title: '页面不存在' },
    })
    expect(code.find('.ud-result__code').text()).toBe('404')

    const custom = mount(Result, {
      props: { status: 'info' },
      slots: {
        icon: () => h('span', { class: 'custom-icon' }, '!'),
      },
    })
    expect(custom.find('.custom-icon').text()).toBe('!')
  })

  it('renders default content and extra slots', () => {
    const wrapper = mount(Result, {
      props: { status: 'error', title: '提交失败' },
      slots: {
        default: '<p class="detail">请检查网络后重试</p>',
        extra: '<button class="retry">重试</button>',
      },
    })
    expect(wrapper.find('.ud-result__content .detail').text()).toBe('请检查网络后重试')
    expect(wrapper.find('.ud-result__extra .retry').text()).toBe('重试')
  })
})
