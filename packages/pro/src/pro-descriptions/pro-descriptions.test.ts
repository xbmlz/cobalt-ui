// @vitest-environment jsdom
import type { ProDescriptionsItem, ProDescriptionsRequest, ProDescriptionsRequestParams } from './types'
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import ProDescriptions from './ProDescriptions.vue'

const items: ProDescriptionsItem[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'budget', label: '月度预算', valueType: 'money' },
  { key: 'active', label: '启用', valueType: 'boolean' },
  {
    key: 'status',
    label: '状态',
    valueType: 'tag',
    tagColor: 'green',
  },
  { key: 'missing', label: '备注' },
]

const data = {
  name: '林安',
  department: '设计',
  budget: 1280,
  active: true,
  status: '启用',
}

function values(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll('.ud-pro-desc__value').map(element => element.text())
}

describe('pro-descriptions', () => {
  it('renders schema items, empty values and value formatters', () => {
    const wrapper = mount(ProDescriptions, {
      props: {
        items: [
          ...items,
          {
            key: 'custom',
            label: '编号',
            formatter: value => `#${String(value)}`,
          },
        ],
        data: { ...data, custom: 7 },
      },
    })

    expect(values(wrapper)).toEqual([
      '林安',
      '设计',
      '¥1,280.00',
      '是',
      '启用',
      '-',
      '#7',
    ])
    expect(wrapper.find('.ud-tag').classes()).toContain('ud-tag--green')
    expect(wrapper.find('.ud-pro-desc__empty').text()).toBe('-')
  })

  it('forwards grid layout props and supports item / extra slots', () => {
    const wrapper = mount(ProDescriptions, {
      props: {
        items: [
          { key: 'name', label: '姓名', span: 2 },
          { key: 'long', label: '超长', span: 8 },
        ],
        data,
        columns: 2,
        layout: 'vertical',
        bordered: true,
        labelWidth: 110,
        title: '成员详情',
        description: '基础信息',
      },
      slots: {
        'extra': '<button class="extra">编辑</button>',
        'item-name': '<strong class="name-slot">{{ value }}</strong>',
      },
    })

    const root = wrapper.find('.ud-pro-desc')
    expect(root.classes()).toContain('ud-pro-desc--bordered')
    expect(root.classes()).toContain('ud-pro-desc--vertical')
    expect(root.attributes('style')).toContain('--ud-pro-desc-columns: 2')
    expect(root.attributes('style')).toContain('--ud-pro-desc-label-width: 110px')
    expect(wrapper.find('.extra').exists()).toBe(true)
    expect(wrapper.find('.name-slot').text()).toBe('林安')
    expect(wrapper.findAll('.ud-pro-desc__item')[0]!.attributes('style')).toContain('--ud-pro-desc-span: 2')
    expect(wrapper.findAll('.ud-pro-desc__item')[1]!.attributes('style')).toContain('--ud-pro-desc-span: 2')
  })

  it('loads data from request, emits success and aborts previous requests', async () => {
    const signals: AbortSignal[] = []
    const request = vi.fn<ProDescriptionsRequest>((params: ProDescriptionsRequestParams) => {
      signals.push(params.signal!)
      return Promise.resolve({ name: `第${signals.length}次` })
    })
    const wrapper = mount(ProDescriptions, {
      props: {
        items,
        request,
        params: { id: 1 },
      },
    })
    await flushPromises()
    await nextTick()

    expect(request.mock.calls[0]![0]).toMatchObject({
      id: 1,
      signal: expect.any(AbortSignal),
    })
    expect(values(wrapper)[0]).toBe('第1次')
    expect(wrapper.emitted('success')).toHaveLength(1)

    await wrapper.setProps({
      params: { id: 2 },
    })
    await flushPromises()
    expect(signals[0]!.aborted).toBe(true)
    expect(signals).toHaveLength(2)
    expect(values(wrapper)[0]).toBe('第2次')
  })

  it('shows request errors in the descriptions area', async () => {
    const request = vi.fn<ProDescriptionsRequest>(async () => {
      throw new Error('详情加载失败')
    })
    const wrapper = mount(ProDescriptions, {
      props: { items, request },
    })
    await flushPromises()

    expect(wrapper.find('.ud-pro-desc__error').text()).toBe('详情加载失败')
    expect(wrapper.emitted('error')).toHaveLength(1)
    expect(wrapper.find('.ud-pro-desc__list').exists()).toBe(false)
  })
})
