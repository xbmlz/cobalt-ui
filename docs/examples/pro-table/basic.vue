<script setup lang="ts">
import type { ProTableColumn, ProTableRequest, ProTableSorter } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'

const people = ['林安', '周舟', '陈默', '许宁', '沈知', '顾言']
const departments = ['设计', '研发', '市场']
const roles = ['产品设计师', '前端工程师', '数据分析师', '项目经理']

const allUsers: TableRow[] = Array.from({ length: 36 }, (_, index) => ({
  id: index + 1,
  name: `${people[index % people.length]} ${Math.floor(index / people.length) + 1}`,
  department: departments[index % departments.length],
  role: roles[index % roles.length],
  amount: 1200 + index * 180,
  status: index % 3 === 0 ? '停用' : '启用',
}))

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名', searchable: true },
  {
    key: 'department',
    label: '部门',
    searchable: {
      type: 'select',
      options: departments.map(department => ({ value: department, label: department })),
    },
  },
  { key: 'role', label: '岗位', searchable: true },
  { key: 'amount', label: '月度预算', valueType: 'money', sortable: true, align: 'right' },
  {
    key: 'status',
    label: '状态',
    valueType: 'tag',
    tagColor: value => value === '启用' ? 'green' : 'neutral',
    searchable: {
      type: 'select',
      options: [
        { value: '启用', label: '启用' },
        { value: '停用', label: '停用' },
      ],
    },
  },
]

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const request: ProTableRequest = async (params) => {
  await delay(280)
  const name = String(params.name ?? '').trim()
  const department = String(params.department ?? '')
  const role = String(params.role ?? '').trim()
  const status = String(params.status ?? '')

  let rows = allUsers.filter(row => (!name || String(row.name).includes(name))
    && (!department || row.department === department)
    && (!role || String(row.role).includes(role))
    && (!status || row.status === status))

  const sorter = params.sorter as ProTableSorter | undefined
  if (sorter) {
    const direction = sorter.order === 'asc' ? 1 : -1
    rows = [...rows].sort((a, b) => (Number(a[sorter.field]) - Number(b[sorter.field])) * direction)
  }

  const total = rows.length
  const start = (params.current - 1) * params.pageSize
  return {
    data: rows.slice(start, start + params.pageSize),
    total,
  }
}
</script>

<template>
  <div class="pro-table-demo">
    <ProTable
      :columns="columns"
      :request="request"
      show-index
      title="成员列表"
      description="请求由 ProTable 发起，翻页、搜索和排序参数会合并到同一次请求。"
      :params="{ source: 'docs' }"
    />
  </div>
</template>

<style scoped>
.pro-table-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
