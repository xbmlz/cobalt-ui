<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名' },
  { key: 'budget', label: '预算', valueType: 'money', align: 'right' },
  { key: 'joinedAt', label: '入职日期', valueType: 'date' },
  { key: 'active', label: '启用', valueType: 'boolean' },
  {
    key: 'status',
    label: '状态',
    valueType: 'tag',
    tagColor: value => value === '启用' ? 'green' : 'neutral',
  },
  {
    key: 'progress',
    label: '完成度',
    align: 'right',
    formatter: value => `${value}%`,
  },
]

const data: TableRow[] = [
  {
    id: 1,
    name: '林安',
    budget: 12800,
    joinedAt: '2023-04-12',
    active: true,
    status: '启用',
    progress: 86,
  },
  {
    id: 2,
    name: '周舟',
    budget: 15200,
    joinedAt: '2022-09-01',
    active: true,
    status: '启用',
    progress: 72,
  },
  {
    id: 3,
    name: '陈默',
    budget: 9800,
    joinedAt: '2024-02-20',
    active: false,
    status: '停用',
    progress: 45,
  },
]
</script>

<template>
  <div class="pro-table-cell-demo">
    <ProTable
      title="单元格展示"
      description="valueType 负责 money / date / boolean / tag 格式化，formatter 可接管任意列的展示结果。"
      :columns="columns"
      :data="data"
      :pagination="false"
    />
  </div>
</template>

<style scoped>
.pro-table-cell-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
