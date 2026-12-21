<script setup lang="ts">
import type { ProFormField } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'
import { reactive, ref } from 'vue'

const model = reactive<Record<string, unknown>>({})

const fields: ProFormField[] = [
  {
    name: 'name',
    label: '姓名',
    required: true,
    defaultValue: '林安',
    placeholder: '请输入姓名',
    help: '用于成员档案与通知展示',
    rules: { required: true, message: '请输入姓名' },
  },
  {
    name: 'department',
    label: '部门',
    type: 'select',
    defaultValue: 'design',
    options: [
      { value: 'design', label: '设计' },
      { value: 'engineer', label: '研发' },
      { value: 'market', label: '市场' },
    ],
  },
  {
    name: 'budget',
    label: '月度预算',
    type: 'number',
    min: 0,
    step: 500,
    defaultValue: 8000,
    info: '单位：元',
    placeholder: '请输入预算',
  },
  {
    name: 'joined',
    label: '入职日期',
    type: 'date',
    defaultValue: '2026-12-18',
  },
  {
    name: 'active',
    label: '启用状态',
    type: 'switch',
    defaultValue: true,
  },
  {
    name: 'notes',
    label: '备注',
    type: 'textarea',
    span: 2,
    placeholder: '补充说明',
  },
]

const submitted = ref('')

function onSubmit(values: Record<string, unknown>) {
  submitted.value = `已校验通过：${String(values.name)} / ${String(values.department)} / 预算 ${String(values.budget)}`
}
</script>

<template>
  <div class="pro-form-schema-demo">
    <ProForm
      v-model="model"
      title="新建成员"
      description="字段由 schema 声明，defaultValue 只在模型缺少该字段时生效。"
      :fields="fields"
      @submit="onSubmit"
      @reset="submitted = ''"
    />
    <p
      v-if="submitted"
      class="pro-form-schema-demo__result"
    >
      {{ submitted }}
    </p>
  </div>
</template>

<style scoped>
.pro-form-schema-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-form-schema-demo__result {
  margin: 16px 0 0;
  color: var(--ud-color-success-text);
  font-size: 14px;
}
</style>
