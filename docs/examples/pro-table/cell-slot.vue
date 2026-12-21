<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'
import { Tag } from '@universe-ui/vue'

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'priority', label: '优先级' },
]

const data: TableRow[] = [
  { id: 1, name: '林安', department: '设计', priority: 'high' },
  { id: 2, name: '周舟', department: '研发', priority: 'medium' },
  { id: 3, name: '陈默', department: '市场', priority: 'low' },
]

const priorityLabels: Record<string, string> = {
  high: '高',
  medium: '中',
  low: '低',
}

const priorityColors: Record<string, 'red' | 'orange' | 'neutral'> = {
  high: 'red',
  medium: 'orange',
  low: 'neutral',
}
</script>

<template>
  <div class="pro-table-cell-slot-demo">
    <ProTable
      title="自定义单元格"
      description="cell 插槽可完全接管非序号、非 Tag 单元格的渲染。"
      :columns="columns"
      :data="data"
      :pagination="false"
    >
      <template #cell="{ column, value }">
        <Tag
          v-if="column?.key === 'priority'"
          size="sm"
          :color="priorityColors[String(value)] ?? 'neutral'"
        >
          {{ priorityLabels[String(value)] ?? value }}
        </Tag>
        <span v-else>{{ value }}</span>
      </template>
    </ProTable>
  </div>
</template>

<style scoped>
.pro-table-cell-slot-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
