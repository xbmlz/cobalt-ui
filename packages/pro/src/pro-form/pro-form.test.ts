// @vitest-environment jsdom
import type { ProFormField } from './types'
import { Form, FormItem, Select } from '@universe-ui/vue'
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import ProForm from './ProForm.vue'

const fields: ProFormField[] = [
  {
    name: 'name',
    label: '姓名',
    type: 'input',
    required: true,
    defaultValue: '林安',
  },
  {
    name: 'department',
    label: '部门',
    type: 'select',
    options: [
      { value: 'design', label: '设计' },
      { value: 'engineer', label: '研发' },
    ],
  },
  {
    name: 'count',
    label: '人数',
    type: 'number',
    defaultValue: 3,
  },
  {
    name: 'active',
    label: '启用',
    type: 'switch',
    defaultValue: true,
  },
  { name: 'joined', label: '加入日期', type: 'date' },
  { name: 'notes', label: '备注', type: 'textarea' },
]

function buttonByText(wrapper: ReturnType<typeof mount>, text: string) {
  return wrapper.findAll('button').find(button => button.text().includes(text))!
}

describe('pro-form', () => {
  it('renders fields from schema and applies defaults', () => {
    const wrapper = mount(ProForm, {
      props: { fields },
    })

    expect(wrapper.findAll('.ud-form-item')).toHaveLength(6)
    expect(wrapper.find('input').element.value).toBe('林安')
    expect(wrapper.findAll('input')[1]!.element.value).toBe('3')
    expect(wrapper.find('.ud-switch').classes()).toContain('ud-switch--checked')
    expect(wrapper.find('textarea').exists()).toBe(true)
  })

  it('submits the current values and responds to reset', async () => {
    const wrapper = mount(ProForm, {
      props: { fields },
    })
    const input = wrapper.find('input')
    await input.setValue('周舟')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.emitted('submit')?.[0]?.[0]).toMatchObject({
      name: '周舟',
      active: true,
    })

    await buttonByText(wrapper, '重置').trigger('click')
    await nextTick()
    expect(wrapper.find('input').element.value).toBe('林安')
    expect(wrapper.emitted('reset')?.[0]?.[0]).toMatchObject({ name: '林安' })
  })

  it('validates required fields before submitting', async () => {
    const wrapper = mount(ProForm, {
      props: {
        fields: [
          {
            name: 'name',
            label: '姓名',
            rules: { required: true, message: '请输入姓名' },
          },
        ],
      },
    })
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.emitted('invalid')?.[0]?.[0]).toMatchObject({ name: '请输入姓名' })
    expect(wrapper.emitted('submit')).toBeUndefined()
    expect(wrapper.text()).toContain('请输入姓名')
  })

  it('shows loading during async submit and can cancel submit with false', async () => {
    let resolve!: (value: boolean) => void
    const submit = vi.fn(() => new Promise<boolean>((res) => {
      resolve = res
    }))
    const wrapper = mount(ProForm, {
      props: { fields, submit },
    })
    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.find('button[type="submit"]').attributes('aria-busy')).toBe('true')

    resolve(false)
    await flushPromises()
    expect(wrapper.find('button[type="submit"]').attributes('aria-busy')).toBeUndefined()
    expect(wrapper.emitted('submit')).toBeUndefined()

    const failed = vi.fn(async () => {
      throw new Error('保存失败')
    })
    const failedWrapper = mount(ProForm, {
      props: { fields, submit: failed },
    })
    await failedWrapper.find('form').trigger('submit')
    await flushPromises()
    expect(failedWrapper.emitted('error')?.[0]?.[0]).toBeInstanceOf(Error)
    expect(failedWrapper.emitted('submit')).toBeUndefined()
  })

  it('forwards layout props and supports custom field slots', () => {
    const wrapper = mount(ProForm, {
      props: {
        fields: [
          { name: 'name', label: '姓名', span: 2 },
          { name: 'avatar', label: '头像', type: 'slot' },
        ],
        columns: 2,
        layout: 'horizontal',
      },
      slots: {
        'field-avatar': '<div class="custom-field">custom</div>',
      },
    })

    expect(wrapper.findComponent(Form).props('columns')).toBe(2)
    expect(wrapper.findComponent(Form).props('layout')).toBe('horizontal')
    expect(wrapper.findAllComponents(FormItem)[0]!.props('span')).toBe(2)
    expect(wrapper.find('.custom-field').text()).toBe('custom')
  })

  it('supports field visibility, dynamic options, disabled predicates and clearOnHide', async () => {
    const linkageFields: ProFormField[] = [
      {
        name: 'type',
        label: '主体类型',
        type: 'select',
        defaultValue: 'personal',
        options: [
          { value: 'personal', label: '个人' },
          { value: 'company', label: '企业' },
        ],
      },
      {
        name: 'company',
        label: '公司名称',
        visible: values => values.type === 'company',
        required: true,
        rules: { required: true, message: '请输入公司名称' },
      },
      {
        name: 'department',
        label: '部门',
        type: 'select',
        visible: values => values.type === 'company',
        options: values => values.type === 'company'
          ? [
              { value: 'ops', label: '运营' },
            ]
          : [],
      },
      {
        name: 'invite',
        label: '邀请码',
        visible: values => values.type === 'personal',
        defaultValue: '',
      },
      {
        name: 'remark',
        label: '备注',
        type: 'textarea',
        disabled: values => values.type === 'company',
      },
    ]
    const wrapper = mount(ProForm, {
      props: {
        fields: linkageFields,
        modelValue: {
          type: 'personal',
          company: '',
          department: '',
          invite: 'ABC',
          remark: '',
        },
      },
    })

    expect(wrapper.findAll('.ud-form-item__label-text').map(label => label.text())).toEqual([
      '主体类型',
      '邀请码',
      '备注',
    ])
    expect(wrapper.find('textarea').element.disabled).toBe(false)

    await wrapper.setProps({
      modelValue: {
        type: 'company',
        company: '',
        department: '',
        invite: 'ABC',
        remark: '',
      },
    })
    await nextTick()
    await flushPromises()

    expect(wrapper.findAll('.ud-form-item__label-text').map(label => label.text())).toEqual([
      '主体类型',
      '公司名称',
      '部门',
      '备注',
    ])
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toMatchObject({ invite: '' })
    const departmentSelect = wrapper.findAllComponents(Select).find(select => select.props('placeholder') === '请选择部门')
    expect(departmentSelect?.props('options')).toEqual([
      { value: 'ops', label: '运营' },
    ])
    expect(wrapper.find('textarea').element.disabled).toBe(true)
  })
})
