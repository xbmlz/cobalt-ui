<script setup lang="ts">
import type { ProTableColumn, ProTableSearchField } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'

const departments = ['设计', '研发', '市场']
const roles = ['产品设计师', '前端工程师', '数据分析师', '项目经理']
const people = ['林安', '周舟', '陈默', '许宁', '沈知', '顾言']

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'role', label: '岗位' },
  {
    key: 'status',
    label: '状态',
    valueType: 'tag',
    tagColor: value => value === '启用' ? 'green' : 'neutral',
  },
]

const searchFields: ProTableSearchField[] = [
  { name: 'name', label: '姓名', placeholder: '请输入姓名' },
  {
    name: 'department',
    label: '部门',
    type: 'select',
    options: departments.map(department => ({ value: department, label: department })),
  },
  { name: 'role', label: '岗位', placeholder: '请输入岗位' },
  {
    name: 'status',
    label: '状态',
    type: 'select',
    options: [
      { value: '启用', label: '启用' },
      { value: '停用', label: '停用' },
    ],
  },
]

const data: TableRow[] = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `${people[index % people.length]} ${Math.floor(index / people.length) + 1}`,
  department: departments[index % departments.length],
  role: roles[index % roles.length],
  status: index % 3 === 0 ? '停用' : '启用',
}))
</script>

<template>
  <div class="pro-table-search-demo">
    <ProTable
      title="成员搜索"
      description="显式传入 search-fields 生成搜索区；超过 3 项时默认折叠，点击“展开”查看全部条件。"
      :columns="columns"
      :data="data"
      :search-fields="searchFields"
      :search-collapse-limit="3"
      :pagination="false"
    />
  </div>
</template>

<style scoped>
.pro-table-search-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
