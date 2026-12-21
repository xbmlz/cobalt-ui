<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'amount', label: '月度预算', valueType: 'money', align: 'right' },
]

const data: TableRow[] = [
  { id: 1, name: '林安', department: '设计', amount: 12800, note: '负责设计系统与体验规范' },
  { id: 2, name: '周舟', department: '研发', amount: 15200, note: '负责组件库与基础建设' },
  { id: 3, name: '陈默', department: '市场', amount: 9800, note: '负责增长分析与活动投放' },
]

function totalAmount(rows: TableRow[]) {
  return rows.reduce((sum, row) => sum + Number(row.amount ?? 0), 0)
}
</script>

<template>
  <div class="pro-table-advanced-demo">
    <ProTable
      title="项目预算"
      description="expandable 配合 expand 插槽展示嵌套信息，summary 插槽渲染汇总行。"
      :columns="columns"
      :data="data"
      expandable
      summary-position="bottom"
      :pagination="false"
    >
      <template #expand="{ row }">
        <div class="pro-table-advanced-demo__detail">
          {{ row.note }}
        </div>
      </template>
      <template #summary="{ data: rows }">
        <span class="pro-table-advanced-demo__summary">
          共 {{ rows.length }} 条 · 合计 ¥ {{ totalAmount(rows).toLocaleString('zh-CN') }}
        </span>
      </template>
    </ProTable>
  </div>
</template>

<style scoped>
.pro-table-advanced-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-table-advanced-demo__detail {
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}

.pro-table-advanced-demo__summary {
  color: var(--ud-color-text);
  font-weight: 500;
}
</style>
