<script setup lang="ts">
import type { ProTableBatchAction, ProTableColumn } from '@universe-ui/pro'
import { ProTable } from '@universe-ui/pro'
import { ref } from 'vue'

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

const selected = ref<string[]>([])
const message = ref('')

const data = ref([
  { id: 1, name: '林安', department: '设计', role: '产品设计师', status: '启用' },
  { id: 2, name: '周舟', department: '研发', role: '前端工程师', status: '启用' },
  { id: 3, name: '陈默', department: '市场', role: '数据分析师', status: '停用' },
  { id: 4, name: '许宁', department: '设计', role: '项目经理', status: '启用' },
  { id: 5, name: '沈知', department: '研发', role: '后端工程师', status: '停用' },
])

const batchActions: ProTableBatchAction[] = [
  {
    key: 'export',
    label: '批量导出',
    type: 'primary',
    onClick: (keys) => {
      message.value = `已导出 ${keys.length} 项`
    },
  },
  {
    key: 'archive',
    label: '批量归档',
    type: 'secondary',
    clearOnSuccess: true,
    onClick: (keys) => {
      message.value = `已归档 ${keys.length} 项`
    },
  },
  {
    key: 'disabled',
    label: '不可用操作',
    disabled: keys => keys.length > 2,
  },
]
</script>

<template>
  <div class="pro-table-selection-demo">
    <ProTable
      v-model:selected="selected"
      title="成员选择"
      description="勾选行后底部浮出批量操作栏，使用 batchActions 配置内置按钮，也可以通过 batch 插槽扩展。"
      :columns="columns"
      :data="data"
      :pagination="false"
      :batch-actions="batchActions"
      selectable
    />
    <p
      v-if="message"
      class="pro-table-selection-demo__message"
    >
      {{ message }}
    </p>
    <p
      v-if="selected.length"
      class="pro-table-selection-demo__summary"
    >
      已选行键：{{ selected.join('、') }}
    </p>
  </div>
</template>

<style scoped>
.pro-table-selection-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-table-selection-demo__message {
  margin: 12px 0 0;
  color: var(--ud-color-success-text);
  font-size: 13px;
}

.pro-table-selection-demo__summary {
  margin: 8px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
}
</style>
