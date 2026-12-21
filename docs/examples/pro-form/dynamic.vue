<script setup lang="ts">
import type { ProFormField } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'
import { computed, reactive } from 'vue'

const model = reactive<Record<string, unknown>>({
  type: 'personal',
  company: '',
  industry: '',
  contact: 'email',
  email: '',
  phone: '',
  wechat: '',
  address: '',
  urgent: false,
  note: '',
})

const baseFields: ProFormField[] = [
  {
    name: 'type',
    label: '客户类型',
    type: 'select',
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
    placeholder: '请输入公司名称',
    rules: { required: true, message: '请输入公司名称' },
  },
  {
    name: 'industry',
    label: '所属行业',
    type: 'select',
    visible: values => values.type === 'company',
    options: values => values.type === 'company'
      ? [
          { value: 'internet', label: '互联网' },
          { value: 'finance', label: '金融' },
          { value: 'education', label: '教育' },
        ]
      : [],
    placeholder: '请选择所属行业',
  },
  {
    name: 'contact',
    label: '联系方式',
    type: 'select',
    options: [
      { value: 'email', label: '邮箱' },
      { value: 'phone', label: '手机号' },
      { value: 'wechat', label: '企业微信' },
    ],
  },
  {
    name: 'email',
    label: '邮箱',
    visible: values => values.contact === 'email',
    placeholder: 'name@example.com',
    rules: { required: true, message: '请输入邮箱' },
  },
  {
    name: 'phone',
    label: '手机号',
    visible: values => values.contact === 'phone',
    placeholder: '请输入手机号',
  },
  {
    name: 'wechat',
    label: '企业微信',
    visible: values => values.contact === 'wechat',
    placeholder: '请输入企业微信号',
  },
  {
    name: 'address',
    label: '邮寄地址',
    visible: values => values.type === 'company',
    clearOnHide: false,
    placeholder: '隐藏后仍保留已填写内容',
  },
  {
    name: 'urgent',
    label: '加急处理',
    type: 'switch',
  },
  {
    name: 'note',
    label: '备注',
    type: 'textarea',
    span: 2,
    disabled: values => values.urgent === true,
    help: '开启加急处理后，备注暂不可编辑',
    placeholder: '补充说明',
  },
]

const fields = computed<ProFormField[]>(() => model.urgent
  ? [
      ...baseFields,
      {
        name: 'deadline',
        label: '期望完成时间',
        type: 'date',
        span: 2,
      },
    ]
  : baseFields)
</script>

<template>
  <div class="pro-form-dynamic-demo">
    <ProForm
      v-model="model"
      title="客户登记"
      description="visible 控制显隐，options 按表单值动态返回，disabled 随字段变化，fields 由 computed 动态生成。"
      :fields="fields"
      :columns="2"
    />
    <p class="pro-form-dynamic-demo__state">
      隐藏后保留的地址：{{ model.address || '（空）' }}
      · 当前邮箱：{{ model.email || '（空）' }}
      · 截止日期：{{ model.urgent ? (model.deadline || '未选择') : '字段已隐藏' }}
    </p>
  </div>
</template>

<style scoped>
.pro-form-dynamic-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-form-dynamic-demo__state {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
}
</style>
