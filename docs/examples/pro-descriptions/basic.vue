<script setup lang="ts">
import type { ProDescriptionsItem } from '@universe-ui/pro'
import { ProDescriptions } from '@universe-ui/pro'

const data = {
  name: '林安',
  department: '设计部',
  role: '产品设计师',
  budget: 18400,
  joined: '2024-03-18',
  active: true,
  status: '启用',
  notes: '负责企业协作产品的交互设计与体验规范。',
}

const items: ProDescriptionsItem[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'role', label: '岗位' },
  { key: 'status', label: '状态', valueType: 'tag', tagColor: 'green' },
  { key: 'budget', label: '月度预算', valueType: 'money' },
  { key: 'joined', label: '入职日期', valueType: 'date' },
  { key: 'active', label: '启用', valueType: 'boolean' },
  { key: 'notes', label: '备注', span: 2 },
]
</script>

<template>
  <div class="pro-desc-demo">
    <ProDescriptions
      title="成员详情"
      description="不确定字段使用占位符，Tag、金额、日期和布尔值由 valueType 统一格式化。"
      :items="items"
      :data="data"
      :columns="3"
      bordered
    >
      <template #extra>
        <button class="pro-desc-demo__action" type="button">编辑资料</button>
      </template>
    </ProDescriptions>
  </div>
</template>

<style scoped>
.pro-desc-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-desc-demo__action {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ud-color-brand-text);
  font: inherit;
  cursor: pointer;
}
</style>
