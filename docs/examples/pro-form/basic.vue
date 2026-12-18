<script setup lang="ts">
import type { ProFormField } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'
import { reactive, ref } from 'vue'

const model = reactive<Record<string, unknown>>({
  name: '林安',
  department: 'design',
  budget: 1280,
  joined: '2026-12-18',
  active: true,
  notes: '',
})

const fields: ProFormField[] = [
  {
    name: 'name',
    label: '姓名',
    required: true,
    placeholder: '请输入姓名',
    rules: { required: true, message: '请输入姓名' },
  },
  {
    name: 'department',
    label: '部门',
    type: 'select',
    placeholder: '请选择部门',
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
    step: 100,
    placeholder: '请输入预算',
  },
  {
    name: 'joined',
    label: '入职日期',
    type: 'date',
  },
  {
    name: 'active',
    label: '启用状态',
    type: 'switch',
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

function save(values: Record<string, unknown>) {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      submitted.value = `已保存：${String(values.name)} / ${String(values.department)}`
      resolve()
    }, 400)
  })
}
</script>

<template>
  <div class="pro-form-demo">
    <ProForm
      v-model="model"
      title="新建成员"
      description="字段由 schema 声明，提交和重置状态由 ProForm 统一管理。"
      :fields="fields"
      :submit="save"
      @reset="submitted = ''"
    />
    <p
      v-if="submitted"
      class="pro-form-demo__success"
    >
      {{ submitted }}
    </p>
  </div>
</template>

<style scoped>
.pro-form-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-form-demo__success {
  margin: 16px 0 0;
  color: var(--ud-color-success-text);
  font-size: var(--ud-font-size-body-sm);
}
</style>
