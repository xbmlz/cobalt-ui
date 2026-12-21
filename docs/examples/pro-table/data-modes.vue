<script setup lang="ts">
import type { ProTableColumn, ProTableRequest } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'
import { Segmented } from '@universe-ui/vue'
import { ref } from 'vue'

const mode = ref<'local' | 'request'>('local')

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'amount', label: '月度预算', valueType: 'money', align: 'right' },
]

const rows: TableRow[] = [
  { id: 1, name: '林安', department: '设计', amount: 12800 },
  { id: 2, name: '周舟', department: '研发', amount: 15200 },
  { id: 3, name: '陈默', department: '市场', amount: 9800 },
]

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const request: ProTableRequest = async (params) => {
  await delay(260)
  const start = (params.current - 1) * params.pageSize
  return {
    data: rows.slice(start, start + params.pageSize),
    total: rows.length,
  }
}
</script>

<template>
  <div class="pro-table-modes-demo">
    <Segmented
      v-model="mode"
      :options="[
        { label: '本地模式', value: 'local' },
        { label: '请求模式', value: 'request' },
      ]"
      aria-label="数据模式"
    />
    <ProTable
      v-if="mode === 'local'"
      key="local"
      title="本地模式"
      description="直接传入 data，ProTable 在本地完成搜索、排序与分页切片。"
      :columns="columns"
      :data="rows"
      :pagination="false"
    />
    <ProTable
      v-else
      key="request"
      title="请求模式"
      description="传入 request，分页、搜索和排序参数会合并后交给请求函数。"
      :columns="columns"
      :request="request"
      :pagination="false"
    />
  </div>
</template>

<style scoped>
.pro-table-modes-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
