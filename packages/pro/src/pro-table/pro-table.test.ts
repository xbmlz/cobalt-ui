// @vitest-environment jsdom
import type { TableRow } from '@universe-ui/vue'
import type { ProTableBatchAction, ProTableColumn, ProTableRequest, ProTableResponse, ProTableSaveHandler, ProTableSearchField } from './types'
import { Table } from '@universe-ui/vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import ProTable from './ProTable.vue'

// jsdom has no ResizeObserver; Popover measures its body when the column settings opens.
vi.stubGlobal('ResizeObserver', class {
  observe() {}
  unobserve() {}
  disconnect() {}
})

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

afterEach(() => {
  localStorage.clear()
  document.body.innerHTML = ''
})

function columnItems() {
  return [
    ...document.body.querySelectorAll('.ud-pro-table__column-item'),
  ] as HTMLElement[]
}

function columnLabels() {
  return columnItems().map(item => item.querySelector('.ud-checkbox')?.textContent?.trim() ?? '')
}

async function dragColumn(from: number, to: number) {
  const items = columnItems()
  items[from]!.dispatchEvent(new Event('dragstart', { bubbles: true, cancelable: true }))
  await nextTick()
  items[to]!.dispatchEvent(new Event('dragover', { bubbles: true, cancelable: true }))
  items[to]!.dispatchEvent(new Event('drop', { bubbles: true, cancelable: true }))
  await nextTick()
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
    expect(wrapper.findAll('button').find(button => button.text().startsWith('列设置'))!.text()).toBe('列设置（5）')
  })

  it('aborts the previous request when a new one starts', async () => {
    const signals: AbortSignal[] = []
    const request = vi.fn<ProTableRequest>((params) => {
      signals.push(params.signal!)
      return new Promise<ProTableResponse>(() => {})
    })
    const wrapper = mount(ProTable, {
      props: { columns, request },
    })
    await nextTick()
    const refresh = wrapper.findAll('button').find(button => button.text() === '刷新')!
    await refresh.trigger('click')
    await nextTick()

    expect(signals).toHaveLength(2)
    expect(signals[0]!.aborted).toBe(true)
    expect(signals[1]!.aborted).toBe(false)

    wrapper.unmount()
    expect(signals[1]!.aborted).toBe(true)
  })

  it('forwards advanced table props and drag events', async () => {
    const wrapper = mount(ProTable, {
      props: {
        columns,
        data: localData,
        pagination: false,
        tree: true,
        expandable: true,
        groupBy: 'department',
        rowSortable: true,
        columnSortable: true,
        summaryPosition: 'top',
      },
    })
    const table = wrapper.findComponent(Table)
    expect(table.props()).toMatchObject({
      tree: true,
      expandable: true,
      groupBy: 'department',
      rowSortable: true,
      columnSortable: true,
      summaryPosition: 'top',
    })

    table.vm.$emit('rowMove', '1', '2')
    table.vm.$emit('columnMove', 'name', 'amount')
    expect(wrapper.emitted('rowMove')?.at(-1)).toEqual(['1', '2'])
    expect(wrapper.emitted('columnMove')?.at(-1)).toEqual(['name', 'amount'])
  })

  it('collapses search fields above the configured limit', async () => {
    const searchFields: ProTableSearchField[] = ['姓名', '部门', '岗位', '状态'].map(label => ({
      name: label,
      label,
    }))
    const wrapper = mount(ProTable, {
      props: {
        columns,
        data: localData,
        pagination: false,
        searchFields,
      },
    })

    expect(wrapper.findAll('.ud-pro-table__field')).toHaveLength(3)
    const toggle = wrapper.findAll('.ud-pro-table__search-actions button').find(button => button.text() === '展开')!
    await toggle.trigger('click')
    expect(wrapper.findAll('.ud-pro-table__field')).toHaveLength(4)
    expect(wrapper.findAll('.ud-pro-table__search-actions button').at(-1)!.text()).toBe('收起')
  })

  it('restores persisted column visibility', async () => {
    localStorage.setItem('ud-pro-table:users', JSON.stringify({ name: false }))
    const wrapper = mount(ProTable, {
      props: {
        columns,
        data: localData,
        persistKey: 'users',
        pagination: false,
      },
    })
    await nextTick()

    expect(wrapper.findAll('.ud-table__th').map(header => header.text())).not.toContain('姓名')
    expect(wrapper.findAll('button').find(button => button.text().startsWith('列设置'))!.text()).toBe('列设置（3）')
  })

  it('reorders columns by dragging in the column settings panel', async () => {
    const wrapper = mount(ProTable, {
      props: {
        columns,
        data: localData.slice(0, 1),
        pagination: false,
      },
    })
    const trigger = wrapper.findAll('.ud-popover-ref').find(item => item.text().startsWith('列设置'))!
    await trigger.trigger('click')
    await nextTick()

    expect(columnLabels()).toEqual(['姓名', '部门', '金额', '状态', '备注'])

    await dragColumn(0, 2)
    expect(columnLabels()).toEqual(['部门', '金额', '姓名', '状态', '备注'])
    expect(wrapper.findAll('.ud-table__th').map(header => header.text())).toEqual(['部门', '金额', '姓名', '状态'])
    const state = wrapper.emitted('update:columnState')?.at(-1)?.[0] as Record<string, unknown>
    expect(state.department).toMatchObject({ show: true, order: 0 })
    expect(state.amount).toMatchObject({ show: true, order: 1 })
    expect(state.name).toMatchObject({ show: true, order: 2 })
    expect(state.note).toMatchObject({ show: false, order: 4 })

    document.body.querySelector<HTMLElement>('.ud-pro-table__reset-columns')!.click()
    await nextTick()
    expect(columnLabels()).toEqual(['姓名', '部门', '金额', '状态', '备注'])
    expect(wrapper.findAll('.ud-table__th').map(header => header.text())).toEqual(['姓名', '部门', '金额', '状态'])
  })

  it('persists and restores dragged column order', async () => {
    const first = mount(ProTable, {
      props: {
        columns,
        data: localData.slice(0, 1),
        persistKey: 'ordered',
        pagination: false,
      },
    })
    const trigger = first.findAll('.ud-popover-ref').find(item => item.text().startsWith('列设置'))!
    await trigger.trigger('click')
    await nextTick()

    await dragColumn(3, 0)
    first.unmount()

    const stored = JSON.parse(localStorage.getItem('ud-pro-table:ordered')!) as Record<string, unknown>
    expect(stored.status).toMatchObject({ show: true, order: 0 })
    expect(stored.name).toMatchObject({ show: true, order: 1 })
    expect(stored.note).toMatchObject({ show: false, order: 4 })

    const second = mount(ProTable, {
      props: {
        columns,
        data: localData.slice(0, 1),
        persistKey: 'ordered',
        pagination: false,
      },
    })
    await nextTick()
    expect(second.findAll('.ud-table__th').map(header => header.text())).toEqual(['状态', '姓名', '部门', '金额'])
    const secondTrigger = second.findAll('.ud-popover-ref').find(item => item.text().startsWith('列设置'))!
    await secondTrigger.trigger('click')
    await nextTick()
    expect(columnLabels()).toEqual(['状态', '姓名', '部门', '金额', '备注'])
  })

  it('supports object columnState entries with show and order', async () => {
    const wrapper = mount(ProTable, {
      props: {
        columns,
        data: localData.slice(0, 1),
        pagination: false,
        columnState: {
          status: { show: true, order: 0 },
          amount: { show: false, order: 1 },
          name: { show: true, order: 2 },
          department: { show: true, order: 3 },
          note: { show: true, order: 4 },
        },
      },
    })
    await nextTick()
    expect(wrapper.findAll('.ud-table__th').map(header => header.text())).toEqual(['状态', '姓名', '部门', '备注'])
    expect(wrapper.findAll('button').find(button => button.text().startsWith('列设置'))!.text()).toBe('列设置（4）')
  })

  it('edits a row inline, emits save and updates local data', async () => {
    const save = vi.fn<ProTableSaveHandler>(() => true)
    const editableColumns: ProTableColumn[] = [
      { key: 'name', label: '姓名', editable: true },
      {
        key: 'department',
        label: '部门',
        editable: {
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
        editable: { type: 'number', min: 0 },
      },
      {
        key: 'active',
        label: '启用',
        valueType: 'boolean',
        editable: { type: 'switch' },
      },
    ]
    const wrapper = mount(ProTable, {
      props: {
        columns: editableColumns,
        data: [
          {
            id: 1,
            name: '林安',
            department: 'design',
            amount: 100,
            active: true,
          },
        ],
        pagination: false,
        save,
      },
    })

    expect(wrapper.findAll('.ud-table__th').map(header => header.text())).toContain('操作')
    await wrapper.findAll('button').find(button => button.text() === '编辑')!.trigger('click')
    await nextTick()
    expect(wrapper.findAll('.ud-pro-table__edit-cell')).toHaveLength(4)
    expect(wrapper.find('.ud-pro-table__edit-cell .ud-select').exists()).toBe(true)
    expect(wrapper.find('.ud-pro-table__edit-cell .ud-switch').exists()).toBe(true)

    await wrapper.find('.ud-pro-table__edit-cell .ud-input input').setValue('周舟')
    await wrapper.findAll('button').find(button => button.text() === '保存')!.trigger('click')
    await flushPromises()

    expect(save).toHaveBeenCalledTimes(1)
    expect(save.mock.calls[0]![0]).toMatchObject({
      name: '周舟',
      department: 'design',
      amount: 100,
      active: true,
    })
    expect(save.mock.calls[0]![1]).toMatchObject({ name: '林安' })
    expect(wrapper.emitted('save')?.[0]?.[0]).toMatchObject({ name: '周舟' })
    expect((wrapper.emitted('update:data')?.[0]?.[0] as TableRow[])[0]).toMatchObject({ id: 1, name: '周舟' })
    expect(wrapper.findAll('.ud-table__row')[0]!.findAll('.ud-pro-table__cell')[0]!.text()).toBe('周舟')
  })

  it('cancels editing and keeps edit mode when saving is rejected or fails', async () => {
    const columnsWithEdit: ProTableColumn[] = [
      { key: 'name', label: '姓名', editable: true },
    ]
    const row = { id: 1, name: '林安' }
    const cancelWrapper = mount(ProTable, {
      props: {
        columns: columnsWithEdit,
        data: [row],
        pagination: false,
      },
    })
    await cancelWrapper.findAll('button').find(button => button.text() === '编辑')!.trigger('click')
    await cancelWrapper.find('.ud-pro-table__edit-cell .ud-input input').setValue('周舟')
    await cancelWrapper.findAll('button').find(button => button.text() === '取消')!.trigger('click')
    await nextTick()
    expect(cancelWrapper.emitted('cancel')).toHaveLength(1)
    expect(cancelWrapper.emitted('save')).toBeUndefined()
    expect(cancelWrapper.findAll('.ud-table__row')[0]!.findAll('.ud-pro-table__cell')[0]!.text()).toBe('林安')

    const save = vi.fn<ProTableSaveHandler>()
      .mockReturnValueOnce(false)
      .mockRejectedValueOnce(new Error('保存失败'))
    const saveWrapper = mount(ProTable, {
      props: {
        columns: columnsWithEdit,
        data: [row],
        pagination: false,
        save,
      },
    })
    await saveWrapper.findAll('button').find(button => button.text() === '编辑')!.trigger('click')
    await saveWrapper.findAll('button').find(button => button.text() === '保存')!.trigger('click')
    await flushPromises()
    expect(saveWrapper.emitted('save')).toBeUndefined()
    expect(saveWrapper.find('.ud-pro-table__edit-cell').exists()).toBe(true)

    await saveWrapper.findAll('button').find(button => button.text() === '保存')!.trigger('click')
    await flushPromises()
    expect(saveWrapper.emitted('error')).toHaveLength(1)
    expect(saveWrapper.emitted('save')).toBeUndefined()
    expect(saveWrapper.find('.ud-pro-table__edit-cell').exists()).toBe(true)
  })

  it('validates editable cells before saving', async () => {
    const save = vi.fn<ProTableSaveHandler>(() => true)
    const columnsWithRules: ProTableColumn[] = [
      {
        key: 'name',
        label: '姓名',
        editable: {
          required: true,
          rules: { min: 2, message: '姓名至少2个字' },
        },
      },
    ]
    const wrapper = mount(ProTable, {
      props: {
        columns: columnsWithRules,
        data: [
          { id: 1, name: '林安' },
        ],
        pagination: false,
        save,
      },
    })
    await wrapper.findAll('button').find(button => button.text() === '编辑')!.trigger('click')
    const input = wrapper.find('.ud-pro-table__edit-cell .ud-input input')
    await input.setValue('周')
    await wrapper.findAll('button').find(button => button.text() === '保存')!.trigger('click')
    await flushPromises()

    expect(save).not.toHaveBeenCalled()
    expect(wrapper.find('.ud-pro-table__edit-error').text()).toBe('姓名至少2个字')
    expect(wrapper.emitted('save')).toBeUndefined()

    await input.setValue('周舟')
    expect(wrapper.find('.ud-pro-table__edit-error').exists()).toBe(false)
    await wrapper.findAll('button').find(button => button.text() === '保存')!.trigger('click')
    await flushPromises()

    expect(save).toHaveBeenCalledTimes(1)
    expect(save.mock.calls[0]![0]).toMatchObject({ name: '周舟' })
    expect(wrapper.emitted('save')).toHaveLength(1)
    expect(wrapper.find('.ud-pro-table__edit-cell').exists()).toBe(false)
  })

  it('runs configured batch actions and clears selection when requested', async () => {
    const actionClick = vi.fn(async () => {})
    const batchActions: ProTableBatchAction[] = [
      {
        key: 'export',
        label: '导出',
        type: 'primary',
        onClick: actionClick,
      },
      { key: 'archive', label: '归档', clearOnSuccess: true },
      { key: 'disabled', label: '禁用操作', disabled: true },
    ]
    const wrapper = mount(ProTable, {
      props: {
        columns,
        data: localData.slice(0, 2),
        pagination: false,
        selectable: true,
        selected: ['1'],
        batchActions,
      },
    })

    expect(wrapper.find('.ud-table__batch').exists()).toBe(true)
    expect(wrapper.findAll('.ud-pro-table__batch-actions button').map(button => button.text())).toEqual([
      '导出',
      '归档',
      '禁用操作',
    ])
    expect(wrapper.findAll('.ud-pro-table__batch-actions button')[2]!.attributes('disabled')).toBeDefined()

    await wrapper.findAll('.ud-pro-table__batch-actions button')[0]!.trigger('click')
    await flushPromises()
    expect(actionClick).toHaveBeenCalledTimes(1)
    expect(actionClick.mock.calls[0]![0]).toEqual(['1'])
    expect(actionClick.mock.calls[0]![1]).toEqual([
      expect.objectContaining({ id: 1 }),
    ])
    expect(wrapper.emitted('batchAction')?.at(-1)?.[0]).toBe('export')

    await wrapper.findAll('.ud-pro-table__batch-actions button')[1]!.trigger('click')
    await flushPromises()
    expect(wrapper.emitted('batchAction')?.at(-1)?.[0]).toBe('archive')
    expect(wrapper.emitted('update:selected')?.at(-1)).toEqual([[]])
  })
})
