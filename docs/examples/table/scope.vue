<script setup lang="ts">
import { Button, Table } from '@universe-ui/vue'
import { computed, ref } from 'vue'

const columns = [
  { key: 'name', label: '姓名', minWidth: 100 },
  { key: 'department', label: '部门', minWidth: 110 },
  { key: 'amount', label: '金额', align: 'right' as const, sortable: true, minWidth: 120 },
  { key: 'state', label: '状态', minWidth: 90 },
]

const data = [
  { id: 1, name: '陈曦', department: '研发部', amount: 18200, state: '已通过' },
  { id: 2, name: '林安', department: '设计部', amount: 26400, state: '待审核' },
  { id: 3, name: '王禹', department: '研发部', amount: 12800, state: '已通过' },
  { id: 4, name: '苏申', department: '设计部', amount: 9600, state: '已驳回' },
  { id: 5, name: '周欣', department: '市场部', amount: 15200, state: '待审核' },
  { id: 6, name: '赵云', department: '市场部', amount: 11400, state: '已通过' },
]

const selected = ref<string[]>([])
const total = computed(() => data.reduce((sum, row) => sum + row.amount, 0))

const treeColumns = [
  { key: 'name', label: '名称', minWidth: 160 },
  { key: 'owner', label: '负责人', minWidth: 100 },
]

const treeData = [
  {
    id: 1,
    name: '组件库',
    owner: '陈曦',
    children: [
      { id: 11, name: '基础组件', owner: '林安' },
      { id: 12, name: '业务组件', owner: '王禹' },
    ],
  },
  { id: 2, name: '设计规范', owner: '苏申' },
]
</script>

<template>
  <div class="table-scope">
    <Table
      v-model:selected="selected"
      :data="data"
      :columns="columns"
      selectable
      bordered
      striped
      :height="220"
    >
      <template #summary>
        <span class="table-scope__summary">合计：{{ total }}</span>
      </template>
      <template #batch="{ selected: keys, clear }">
        <Button
          type="secondary"
          size="sm"
          @click="clear"
        >
          清空选择（{{ keys.length }}）
        </Button>
      </template>
    </Table>
    <Table
      :data="treeData"
      :columns="treeColumns"
      tree
      size="compact"
      bordered
    />
    <p class="table-scope__hint">
      点击金额表头可排序，勾选行出现批量操作栏，固定高度内表头吸顶；下方的树形表格可在首列展开子级。
    </p>
  </div>
</template>

<style scoped>
.table-scope {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 16px;
}

.table-scope__summary {
  font-size: var(--ud-font-size-body-sm);
}

.table-scope__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
