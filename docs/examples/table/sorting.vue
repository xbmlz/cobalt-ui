<script setup lang="ts">
import { Table } from '@universe-ui/vue'
import { ref } from 'vue'

const columns = [
  { key: 'name', label: '姓名', minWidth: 120 },
  { key: 'department', label: '部门', minWidth: 120 },
  { key: 'orders', label: '订单数', align: 'right' as const, sortable: true, minWidth: 110 },
  { key: 'amount', label: '采购金额', align: 'right' as const, sortable: true, minWidth: 120 },
]

const data = [
  { id: 1, name: '陈曦', department: '研发部', orders: 12, amount: 18200 },
  { id: 2, name: '林安', department: '设计部', orders: 7, amount: 26400 },
  { id: 3, name: '王禹', department: '研发部', orders: 19, amount: 12800 },
  { id: 4, name: '苏申', department: '设计部', orders: 5, amount: 9600 },
]

const sortLabel = ref('尚未排序')

function onSortChange(key: string | null, direction: 'asc' | 'desc' | null) {
  if (!key || !direction) {
    sortLabel.value = '尚未排序'
    return
  }
  const label = columns.find(column => column.key === key)?.label ?? key
  sortLabel.value = `${label} · ${direction === 'asc' ? '升序' : '降序'}`
}
</script>

<template>
  <div class="table-sorting">
    <Table
      :data="data"
      :columns="columns"
      bordered
      @sort-change="onSortChange"
    />
    <p class="table-sorting__value">
      当前排序：{{ sortLabel }}
    </p>
  </div>
</template>

<style scoped>
.table-sorting {
  box-sizing: border-box;
  width: 100%;
}

.table-sorting__value {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
