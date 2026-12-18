// @vitest-environment jsdom
import type { ProListMetas, ProListRequest } from './types'
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import ProList from './ProList.vue'

const metas: ProListMetas = {
  title: 'name',
  subtitle: 'owner',
  description: 'description',
  avatar: 'avatar',
  tags: 'tags',
  extra: 'updated',
}

const data = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  name: `项目 ${index + 1}`,
  owner: `负责人 ${index + 1}`,
  description: `描述 ${index + 1}`,
  avatar: `/avatar-${index + 1}.png`,
  tags: index === 0
    ? [
        '设计',
        { label: '进行中', color: 'green' },
      ]
    : ['研发'],
  updated: `今天 ${index + 1}:00`,
}))

function nextPageButton(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll('.ud-pagination__btn').at(-1)!
}

describe('pro-list', () => {
  it('renders local items through metas', () => {
    const wrapper = mount(ProList, {
      props: {
        data,
        metas,
        pagination: false,
      },
    })

    expect(wrapper.findAll('.ud-pro-list__item')).toHaveLength(6)
    expect(wrapper.find('.ud-pro-list__title-text').text()).toBe('项目 1')
    expect(wrapper.find('.ud-pro-list__subtitle').text()).toBe('负责人 1')
    expect(wrapper.find('.ud-pro-list__description-text').text()).toBe('描述 1')
    expect(wrapper.find('.ud-pro-list__avatar img').attributes('src')).toBe('/avatar-1.png')
    expect(wrapper.find('.ud-pro-list__extra').text()).toBe('今天 1:00')
    const firstTags = wrapper.findAll('.ud-pro-list__item')[0]!.findAll('.ud-pro-list__tags .ud-tag')
    expect(firstTags.map(tag => tag.text())).toEqual(['设计', '进行中'])
    expect(firstTags[1]!.classes()).toContain('ud-tag--green')
  })

  it('paginates local data and supports item, action and toolbar slots', async () => {
    const wrapper = mount(ProList, {
      props: {
        data,
        metas,
        initialPageSize: 4,
        title: '项目动态',
        description: '最近更新',
      },
      slots: {
        toolbar: '<button class="toolbar-action">新建</button>',
        actions: '<button class="row-action">查看</button>',
        item: '<div class="custom-item">{{ item.name }}</div>',
      },
    })

    expect(wrapper.find('.ud-pro-list__toolbar .toolbar-action').exists()).toBe(true)
    expect(wrapper.findAll('.ud-pro-list__item')).toHaveLength(4)
    expect(wrapper.findAll('.custom-item')[0]!.text()).toBe('项目 1')
    expect(wrapper.find('.row-action').exists()).toBe(false)

    await nextPageButton(wrapper).trigger('click')
    await nextTick()
    expect(wrapper.findAll('.custom-item').map(item => item.text())).toEqual(['项目 5', '项目 6'])
  })

  it('renders actions slot, empty state and item click content', () => {
    const wrapper = mount(ProList, {
      props: { data: [], pagination: false },
      slots: {
        empty: '<span class="empty-slot">没有项目</span>',
        actions: '<button class="row-action">操作</button>',
      },
    })
    expect(wrapper.find('.empty-slot').text()).toBe('没有项目')

    const withActions = mount(ProList, {
      props: {
        data: data.slice(0, 1),
        metas,
        pagination: false,
      },
      slots: {
        actions: '<button class="row-action">操作</button>',
        content: '<div class="content-slot">{{ item.name }}</div>',
      },
    })
    expect(withActions.find('.row-action').text()).toBe('操作')
    expect(withActions.find('.content-slot').text()).toBe('项目 1')
  })

  it('loads request data, aborts stale requests and emits errors', async () => {
    const signals: AbortSignal[] = []
    const request = vi.fn<ProListRequest>(async (params) => {
      signals.push(params.signal!)
      return {
        data: [
          {
            id: params.current,
            name: `第 ${params.current} 页`,
            owner: '林安',
            description: '',
            avatar: '',
            tags: [],
            updated: '',
          },
        ],
        total: 25,
      }
    })
    const wrapper = mount(ProList, {
      props: {
        request,
        metas,
        initialPageSize: 10,
        params: { type: 'project' },
      },
    })
    await flushPromises()
    expect(request.mock.calls[0]![0]).toMatchObject({ current: 1, pageSize: 10, type: 'project' })
    expect(wrapper.find('.ud-pro-list__title-text').text()).toBe('第 1 页')

    await nextPageButton(wrapper).trigger('click')
    await flushPromises()
    expect(signals[0]!.aborted).toBe(true)
    expect(request.mock.calls.at(-1)![0]).toMatchObject({ current: 2, pageSize: 10 })
    expect(wrapper.find('.ud-pro-list__title-text').text()).toBe('第 2 页')

    const failed = vi.fn<ProListRequest>(async () => {
      throw new Error('列表加载失败')
    })
    const errorWrapper = mount(ProList, {
      props: { request: failed, metas },
    })
    await flushPromises()
    expect(errorWrapper.find('.ud-pro-list__error').text()).toBe('列表加载失败')
    expect(errorWrapper.emitted('error')).toHaveLength(1)
  })
})
