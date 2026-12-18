<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'

const columns: ProTableColumn[] = [
  { key: 'name', label: '组织', minWidth: 220 },
  { key: 'owner', label: '负责人', minWidth: 120 },
  { key: 'count', label: '人数', minWidth: 100, align: 'right' },
]

const data: TableRow[] = [
  {
    id: 'rd',
    name: '研发部',
    owner: '陈曦',
    count: 36,
    children: [
      { id: 'fe', name: '前端组', owner: '陈曦', count: 12 },
      { id: 'be', name: '后端组', owner: '王禹', count: 18 },
      { id: 'qa', name: '质量组', owner: '周欣', count: 6 },
    ],
  },
  {
    id: 'design',
    name: '设计部',
    owner: '林安',
    count: 12,
    children: [
      { id: 'ixd', name: '交互组', owner: '林安', count: 5 },
      { id: 'vd', name: '视觉组', owner: '苏申', count: 7 },
    ],
  },
  {
    id: 'market',
    name: '市场部',
    owner: '赵云',
    count: 9,
  },
]
</script>

<template>
  <div class="pro-table-tree-demo">
    <ProTable
      title="组织架构"
      description="树形数据直接传给 ProTable，展开状态与列设置会保留在当前表格实例中。"
      :columns="columns"
      :data="data"
      tree
      :pagination="false"
      persist-key="pro-table-tree"
    />
  </div>
</template>

<style scoped>
.pro-table-tree-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
