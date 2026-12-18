<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import { ProTable } from '@universe-ui/pro'
import { ref } from 'vue'

const data = ref([
  { id: 1, name: '林安', department: '设计', amount: 1280, active: true },
  { id: 2, name: '周舟', department: '研发', amount: 1560, active: true },
  { id: 3, name: '陈默', department: '市场', amount: 980, active: false },
])

const columns: ProTableColumn[] = [
  {
    key: 'name',
    label: '姓名',
    editable: {
      required: true,
      rules: { min: 2, message: '姓名至少 2 个字' },
    },
  },
  {
    key: 'department',
    label: '部门',
    editable: {
      type: 'select',
      required: true,
      options: [
        { value: '设计', label: '设计' },
        { value: '研发', label: '研发' },
        { value: '市场', label: '市场' },
      ],
    },
  },
  {
    key: 'amount',
    label: '月度预算',
    valueType: 'money',
    align: 'right',
    editable: { type: 'number', min: 0, step: 100 },
  },
  {
    key: 'active',
    label: '启用',
    valueType: 'boolean',
    editable: { type: 'switch' },
  },
]

function save() {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 300)
  })
}
</script>

<template>
  <div class="pro-table-editable-demo">
    <ProTable
      v-model:data="data"
      title="成员预算"
      description="点击“编辑”修改行内字段；保存前会校验必填和最小长度，校验通过后通过 v-model:data 写回本地数据。"
      :columns="columns"
      :save="save"
      :pagination="false"
    />
  </div>
</template>

<style scoped>
.pro-table-editable-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
