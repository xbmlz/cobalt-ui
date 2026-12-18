<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import { ProTable } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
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

const data = ref([
  { id: 1, name: '林安', department: '设计', role: '产品设计师', status: '启用' },
  { id: 2, name: '周舟', department: '研发', role: '前端工程师', status: '启用' },
  { id: 3, name: '陈默', department: '市场', role: '数据分析师', status: '停用' },
  { id: 4, name: '许宁', department: '设计', role: '项目经理', status: '启用' },
  { id: 5, name: '沈知', department: '研发', role: '后端工程师', status: '停用' },
])
</script>

<template>
  <div class="pro-table-selection-demo">
    <ProTable
      v-model:selected="selected"
      title="成员选择"
      description="勾选行后底部浮出批量操作栏，可通过 batch 插槽添加导出等操作。"
      :columns="columns"
      :data="data"
      :pagination="false"
      selectable
    >
      <template #batch="{ selected: keys }">
        <Button
          size="sm"
          type="primary"
        >
          导出 {{ keys.length }} 项
        </Button>
      </template>
    </ProTable>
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

.pro-table-selection-demo__summary {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
}
</style>
