<script setup lang="ts">
import { Button, Table } from '@universe-ui/vue'
import { ref } from 'vue'

const columns = [
  { key: 'name', label: '姓名', minWidth: 100 },
  { key: 'department', label: '部门', minWidth: 110 },
  { key: 'amount', label: '采购金额', align: 'right' as const, minWidth: 140 },
  { key: 'action', label: '操作', width: 90 },
]

const data = [
  { id: 1, name: '陈曦', department: '研发部', amount: 18200 },
  { id: 2, name: '林安', department: '设计部', amount: 26400 },
  { id: 3, name: '王禹', department: '研发部', amount: 12800 },
]

const selected = ref<string[]>([])
</script>

<template>
  <div class="table-usage">
    <Table
      v-model:selected="selected"
      :data="data"
      :columns="columns"
      selectable
      bordered
    >
      <template #cell="{ column, value }">
        <Button
          v-if="column?.key === 'action'"
          type="link"
          size="sm"
        >
          查看
        </Button>
        <template v-else>
          {{ value }}
        </template>
      </template>
    </Table>
    <p class="table-usage__hint">
      同一模块使用统一尺寸与边界；勾选列在最左侧，操作列在最右侧，金额等数值列右对齐。
    </p>
  </div>
</template>

<style scoped>
.table-usage {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.table-usage__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
