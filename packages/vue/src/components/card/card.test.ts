// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Card from './Card.vue'

describe('card', () => {
  it('renders the title, subtitle and body', () => {
    const wrapper = mount(Card, {
      props: {
        title: '项目概况',
        subtitle: '更新于昨天',
      },
      slots: {
        default: '<p class="body">正文内容</p>',
      },
    })
    expect(wrapper.find('.ud-card__title').text()).toBe('项目概况')
    expect(wrapper.find('.ud-card__subtitle').text()).toBe('更新于昨天')
    expect(wrapper.find('.body').exists()).toBe(true)
  })

  it('renders the cover and extra slots', () => {
    const wrapper = mount(Card, {
      props: { title: '项目概况' },
      slots: {
        cover: '<div class="cover">封面</div>',
        extra: '<button class="extra">更多</button>',
      },
    })
    expect(wrapper.find('.ud-card__cover .cover').exists()).toBe(true)
    expect(wrapper.find('.extra').exists()).toBe(true)
  })
})
