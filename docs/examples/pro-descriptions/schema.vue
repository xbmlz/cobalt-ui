<script setup lang="ts">
import type { ProDescriptionsItem } from '@universe-ui/pro'
import { ProDescriptions } from '@universe-ui/pro'

const data = {
  name: '林安',
  status: '在职',
  budget: 18400,
  joined: '2024-03-18',
  active: true,
  projects: 4,
  notes: '负责企业协作产品的交互设计与体验规范建设。',
  emergencyContact: '',
}

const items: ProDescriptionsItem[] = [
  { key: 'name', label: '姓名' },
  {
    key: 'status',
    label: '状态',
    valueType: 'tag',
    tagColor: value => value === '在职' ? 'green' : 'orange',
  },
  { key: 'budget', label: '月度预算', valueType: 'money' },
  { key: 'joined', label: '入职日期', valueType: 'date' },
  { key: 'active', label: '启用', valueType: 'boolean' },
  {
    key: 'projects',
    label: '在研项目',
    formatter: (value, row) => `${value} 个 · 预算 ${Number(row.budget).toLocaleString('zh-CN')} 元`,
  },
  { key: 'notes', label: '备注', span: 2 },
  {
    key: 'emergencyContact',
    label: '紧急联系人',
    span: 2,
    emptyText: '未填写',
  },
  { key: 'backupContact', label: '备用联系人' },
]
</script>

<template>
  <div class="pro-desc-schema-demo">
    <ProDescriptions
      title="成员详情"
      description="span 控制跨列，formatter 优先于 valueType，空值显示 emptyText。"
      :items="items"
      :data="data"
      :columns="3"
      empty-text="暂无"
      bordered
    />
  </div>
</template>

<style scoped>
.pro-desc-schema-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
