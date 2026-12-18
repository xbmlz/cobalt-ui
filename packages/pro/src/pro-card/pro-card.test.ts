// @vitest-environment jsdom
import type { ProCardTab } from './types'
import { Card } from '@universe-ui/vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import ProCard from './ProCard.vue'

describe('pro-card', () => {
  it('forwards card props and renders header, cover, footer and actions slots', () => {
    const wrapper = mount(ProCard, {
      props: {
        title: '项目概览',
        subtitle: '本周进度',
        avatar: '/avatar.png',
        cover: '/cover.png',
        padding: 20,
        radius: 'l',
        shadow: 's1',
      },
      slots: {
        extra: '<span class="extra">进行中</span>',
        default: '<div class="body">正文</div>',
        footer: '<span class="footer">页脚</span>',
        actions: '<button class="action">查看</button>',
      },
    })

    expect(wrapper.classes()).toContain('ud-pro-card')
    expect(wrapper.find('.ud-pro-card__title').text()).toBe('项目概览')
    expect(wrapper.find('.ud-pro-card__subtitle').text()).toBe('本周进度')
    expect(wrapper.find('.ud-pro-card__avatar img').attributes('src')).toBe('/avatar.png')
    expect(wrapper.find('.ud-card__cover img').attributes('src')).toBe('/cover.png')
    expect(wrapper.find('.body').text()).toBe('正文')
    expect(wrapper.find('.footer').text()).toBe('页脚')
    expect(wrapper.find('.action').text()).toBe('查看')

    const card = wrapper.findComponent(Card)
    expect(card.props()).toMatchObject({
      border: true,
      padding: 20,
      radius: 'l',
      shadow: 's1',
    })
  })

  it('collapses and expands without triggering card clicks', async () => {
    const wrapper = mount(ProCard, {
      props: {
        title: '可折叠卡片',
        collapsible: true,
        clickable: true,
      },
      slots: {
        default: '<div class="body">内容</div>',
      },
    })
    const collapse = wrapper.find('.ud-pro-card__collapse')
    expect(collapse.attributes('aria-expanded')).toBe('true')
    await collapse.trigger('click')
    await nextTick()

    expect(wrapper.emitted('update:collapsed')?.at(-1)).toEqual([true])
    expect(wrapper.emitted('collapse')?.at(-1)).toEqual([true])
    expect(wrapper.emitted('click')).toBeUndefined()
    expect(wrapper.classes()).toContain('ud-pro-card--collapsed')
    expect(wrapper.find('.ud-pro-card__collapse').attributes('aria-expanded')).toBe('false')
  })

  it('switches tabs and skips disabled tabs', async () => {
    const tabs: ProCardTab[] = [
      { key: 'overview', label: '概览' },
      { key: 'activity', label: '动态' },
      { key: 'archived', label: '归档', disabled: true },
    ]
    const wrapper = mount(ProCard, {
      props: { title: '项目', tabs },
      slots: {
        'tab-overview': '<div class="overview">概览内容</div>',
        'tab-activity': '<div class="activity">动态内容</div>',
      },
    })

    expect(wrapper.findAll('.ud-pro-card__tab')).toHaveLength(3)
    expect(wrapper.find('.overview').text()).toBe('概览内容')
    expect(wrapper.findAll('.ud-pro-card__tab')[0]!.attributes('aria-selected')).toBe('true')

    await wrapper.findAll('.ud-pro-card__tab')[1]!.trigger('click')
    await nextTick()
    expect(wrapper.emitted('update:activeTab')?.at(-1)).toEqual(['activity'])
    expect(wrapper.emitted('tabChange')?.at(-1)?.[0]).toBe('activity')
    expect(wrapper.find('.activity').text()).toBe('动态内容')
    expect(wrapper.find('.overview').exists()).toBe(false)

    await wrapper.findAll('.ud-pro-card__tab')[2]!.trigger('click')
    expect(wrapper.emitted('update:activeTab')).toHaveLength(1)
  })

  it('renders a skeleton while loading and restores content afterwards', async () => {
    const wrapper = mount(ProCard, {
      props: { title: '加载卡片', loading: true },
      slots: {
        default: '<div class="body">正文</div>',
      },
    })

    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.find('.ud-pro-card__skeleton').exists()).toBe(true)
    expect(wrapper.find('.body').exists()).toBe(false)

    await wrapper.setProps({ loading: false })
    await nextTick()
    expect(wrapper.attributes('aria-busy')).toBeUndefined()
    expect(wrapper.find('.ud-pro-card__skeleton').exists()).toBe(false)
    expect(wrapper.find('.body').text()).toBe('正文')
  })
})
