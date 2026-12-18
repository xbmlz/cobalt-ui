// @vitest-environment jsdom
import type { TableRow } from '@universe-ui/vue'
import type { ProTableColumn, ProTableRequest, ProTableResponse } from './types'
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import ProTable from './ProTable.vue'

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名', searchable: true },
  {
    key: 'department',
    label: '部门',
    searchable: {
      type: 'select',
      options: [
        { value: 'design', label: '设计' },
        { value: 'engineer', label: '研发' },
      ],
    },
  },
  {
    key: 'amount',
    label: '金额',
    valueType: 'money',
    sortable: true,
  },
  {
    key: 'status',
    label: '状态',
    valueType: 'tag',
    tagColor: value => value === '启用'
      ? 'green'
      : 'neutral',
  },
  { key: 'note', label: '备注', hideInTable: true },
]

const localData: TableRow[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  name: `记录 ${index + 1}`,
  department: index % 2 === 0
    ? 'design'
    : 'engineer',
  amount: (index + 1) * 10,
  status: index % 2 === 0
    ? '启用'
    : '停用',
}))

function createDeferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise
    reject = rejectPromise
  })
  return { promise, resolve, reject }
}

function rowTexts(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll('.ud-table__row').map(row => row.findAll('.ud-table__td')[0]!.text())
}

function nextPageButton(wrapper: ReturnType<typeof mount>) {
  const buttons = wrapper.findAll('.ud-pagination__btn')
  return buttons.at(-1)!
}

describe('pro-table', () => {
  it('requests the first page and renders the response total', async () => {
    const request = vi.fn<ProTableRequest>(async () => ({
      data: [
        {
          id: 1,
          name: '林安',
          department: '设计',
          amount: 1280,
          status: '启用',
        },
        {
          id: 2,
          name: '周舟',
          department: '研发',
          amount: 960,
          status: '停用',
        },
      ],
      total: 42,
    }))
    const wrapper = mount(ProTable, {
      props: {
        columns,
        request,
        initialPageSize: 20,
        params: { department: 'design' },
      },
    })
    await flushPromises()

    expect(request).toHaveBeenCalledTimes(1)
    expect(request.mock.calls[0]![0]).toMatchObject({
      current: 1,
      pageSize: 20,
      department: 'design',
    })
    expect(wrapper.findAll('.ud-table__row')).toHaveLength(2)
    expect(wrapper.find('.ud-pagination__total').text()).toContain('42')
  })

  it('submits search values and resets to the first page', async () => {
    const request = vi.fn<ProTableRequest>(async () => ({
      data: [
        {
          id: 1,
          name: '林安',
          department: '设计',
          amount: 1280,
          status: '启用',
        },
      ],
      total: 1,
    }))
    const wrapper = mount(ProTable, {
      props: {
        columns,
        request,
        params: { department: 'design' },
      },
    })
    await flushPromises()

    const input = wrapper.find('.ud-pro-table__search .ud-input input')
    await input.setValue('林')
    await wrapper.find('.ud-pro-table__search').trigger('submit')
    await flushPromises()

    expect(request.mock.calls.at(-1)![0]).toMatchObject({
      current: 1,
      pageSize: 10,
      department: 'design',
      name: '林',
    })
  })

  it('requests the next page using the current search values', async () => {
    const request = vi.fn<ProTableRequest>(async params => ({
      data: [
        {
          id: params.current,
          name: `第 ${params.current} 页`,
          department: '设计',
          amount: 100,
          status: '启用',
        },
      ],
      total: 25,
    }))
    const wrapper = mount(ProTable, {
      props: { columns, request, initialPageSize: 10 },
    })
    await flushPromises()

    await nextPageButton(wrapper).trigger('click')
    await flushPromises()

    expect(request.mock.calls.at(-1)![0]).toMatchObject({
      current: 2,
      pageSize: 10,
    })
    expect(rowTexts(wrapper)).toEqual(['第 2 页'])
  })

  it('keeps the newest response when requests overlap', async () => {
    const first = createDeferred<ProTableResponse>()
    const second = createDeferred<ProTableResponse>()
    const request = vi.fn<ProTableRequest>()
      .mockImplementationOnce(() => first.promise)
      .mockImplementationOnce(() => second.promise)
    const wrapper = mount(ProTable, {
      props: { columns, request },
    })
    await nextTick()
    const refresh = wrapper.findAll('button').find(button => button.text() === '刷新')!
    await refresh.trigger('click')
    await nextTick()

    second.resolve({
      data: [
        {
          id: 2,
          name: '第二次',
          department: '研发',
          amount: 20,
          status: '启用',
        },
      ],
      total: 1,
    })
    await flushPromises()
    expect(rowTexts(wrapper)).toEqual(['第二次'])

    first.resolve({
      data: [
        {
          id: 1,
          name: '第一次',
          department: '设计',
          amount: 10,
          status: '启用',
        },
      ],
      total: 1,
    })
    await flushPromises()
    expect(rowTexts(wrapper)).toEqual(['第二次'])
    expect(wrapper.find('.ud-spin-container').attributes('aria-busy')).toBeUndefined()
  })

  it('shows the request error in the table and exposes it on the component', async () => {
    const request = vi.fn<ProTableRequest>(async () => {
      throw new Error('网络中断')
    })
    const wrapper = mount(ProTable, {
      props: { columns, request },
    })
    await flushPromises()

    expect(wrapper.find('.ud-table__empty').text()).toContain('网络中断')
    expect(wrapper.findAll('.ud-table__row')).toHaveLength(0)
    expect(wrapper.find('.ud-spin-container').attributes('aria-busy')).toBeUndefined()
  })

  it('paginates and filters local data without a request', async () => {
    const wrapper = mount(ProTable, {
      props: {
        columns,
        data: localData,
        initialPageSize: 5,
      },
    })
    expect(rowTexts(wrapper)).toEqual(['记录 1', '记录 2', '记录 3', '记录 4', '记录 5'])

    await nextPageButton(wrapper).trigger('click')
    await nextTick()
    expect(rowTexts(wrapper)).toEqual([
      '记录 6',
      '记录 7',
      '记录 8',
      '记录 9',
      '记录 10',
    ])

    const input = wrapper.find('.ud-pro-table__search .ud-input input')
    await input.setValue('记录 12')
    await nextTick()
    expect(rowTexts(wrapper)).toEqual([
      '记录 6',
      '记录 7',
      '记录 8',
      '记录 9',
      '记录 10',
    ])
    await wrapper.find('.ud-pro-table__search').trigger('submit')
    await nextTick()
    expect(rowTexts(wrapper)).toEqual(['记录 12'])
  })

  it('sorts local data through the table sort indicator', async () => {
    const wrapper = mount(ProTable, {
      props: { columns, data: localData, pagination: false },
    })
    const amountHeader = wrapper.findAll('.ud-table__th').find(header => header.text().includes('金额'))!
    await amountHeader.trigger('click')
    await nextTick()

    const amounts = wrapper.findAll('.ud-table__row').map(row => row.findAll('.ud-table__td')[2]!.text())
    expect(amounts.slice(0, 3)).toEqual(['¥10.00', '¥20.00', '¥30.00'])
  })

  it('formats value types, adds an index column and honours hidden columns', () => {
    const wrapper = mount(ProTable, {
      props: {
        columns,
        data: localData.slice(0, 2),
        showIndex: true,
        pagination: false,
      },
    })

    const headers = wrapper.findAll('.ud-table__th').map(header => header.text())
    expect(headers).toEqual(['序号', '姓名', '部门', '金额', '状态'])
    expect(wrapper.find('.ud-pro-table__index').text()).toBe('1')
    expect(wrapper.findAll('.ud-table__row')[0]!.findAll('.ud-table__td')[3]!.text()).toBe('¥10.00')
    expect(wrapper.find('.ud-tag').text()).toBe('启用')
    expect(wrapper.find('.ud-tag').classes()).toContain('ud-tag--green')
  })
})
