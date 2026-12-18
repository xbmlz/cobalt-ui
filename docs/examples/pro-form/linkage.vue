<script setup lang="ts">
import type { ProFormField } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'
import { reactive } from 'vue'

const model = reactive<Record<string, unknown>>({
  type: 'personal',
  company: '',
  department: '',
  invite: 'WELCOME',
  remark: '',
})

const fields: ProFormField[] = [
  {
    name: 'type',
    label: '主体类型',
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
    name: 'department',
    label: '部门',
    type: 'select',
    placeholder: '请选择部门',
    options: values => values.type === 'company'
      ? [
          { value: 'ops', label: '运营部' },
          { value: 'finance', label: '财务部' },
        ]
      : [
          { value: 'design', label: '设计部' },
          { value: 'market', label: '市场部' },
        ],
  },
  {
    name: 'invite',
    label: '邀请码',
    visible: values => values.type === 'personal',
    clearOnHide: true,
    placeholder: '切换为企业主体后自动清空',
  },
  {
    name: 'remark',
    label: '备注',
    type: 'textarea',
    span: 2,
    disabled: values => values.type === 'company',
    placeholder: '企业主体下暂不可填写',
  },
]
</script>

<template>
  <div class="pro-form-linkage-demo">
    <ProForm
      v-model="model"
      title="主体信息"
      description="切换主体类型会联动字段显隐、下拉选项、禁用状态，并清空隐藏字段。"
      :fields="fields"
      :columns="2"
    />
    <p class="pro-form-linkage-demo__state">
      当前邀请码：{{ model.invite || '（已清空）' }}
    </p>
  </div>
</template>

<style scoped>
.pro-form-linkage-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-form-linkage-demo__state {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
}
</style>
