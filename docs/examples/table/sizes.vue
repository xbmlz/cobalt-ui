<script setup lang="ts">
import { Table } from '@universe-ui/vue'

const columns = [
  { key: 'name', label: '姓名', minWidth: 120 },
  { key: 'department', label: '部门', minWidth: 120 },
  { key: 'role', label: '职位', minWidth: 140 },
]

const data = [
  { id: 1, name: '陈曦', department: '研发部', role: '前端工程师' },
  { id: 2, name: '林安', department: '设计部', role: '交互设计师' },
  { id: 3, name: '王禹', department: '研发部', role: '后端工程师' },
]

const sizes = [
  { value: 'compact' as const, label: 'compact · 紧凑型（上下内边距 8px）' },
  { value: 'default' as const, label: 'default · 基础型（上下内边距 12px）' },
  { value: 'loose' as const, label: 'loose · 宽松型（上下内边距 16px）' },
]
</script>

<template>
  <div class="table-sizes">
    <div
      v-for="item in sizes"
      :key="item.value"
      class="table-sizes__item"
    >
      <p class="table-sizes__label">
        {{ item.label }}
      </p>
      <Table
        :data="data"
        :columns="columns"
        :size="item.value"
        bordered
      />
    </div>
  </div>
</template>

<style scoped>
.table-sizes {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 20px;
}

.table-sizes__label {
  margin: 0 0 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
