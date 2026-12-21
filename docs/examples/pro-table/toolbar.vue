<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { ref } from 'vue'

const message = ref('')

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'role', label: '岗位' },
  { key: 'note', label: '备注', hideInTable: true },
]

const data: TableRow[] = [
  { id: 1, name: '林安', department: '设计', role: '产品设计师', note: '负责设计系统' },
  { id: 2, name: '周舟', department: '研发', role: '前端工程师', note: '负责组件库' },
  { id: 3, name: '陈默', department: '市场', role: '数据分析师', note: '负责增长分析' },
]
</script>

<template>
  <div class="pro-table-toolbar-demo">
    <ProTable
      title="成员列表"
      description="工具栏提供刷新、密度、列设置与全屏；列设置中可勾选显隐，也可拖拽左侧手柄调整列顺序。"
      :columns="columns"
      :data="data"
      show-index
      :options="{ density: false, fullscreen: false }"
      :pagination="false"
    >
      <template #toolbar>
        <Button
          type="primary"
          size="sm"
          @click="message = '已触发新建成员操作'"
        >
          新建成员
        </Button>
      </template>
    </ProTable>
    <p
      v-if="message"
      class="pro-table-toolbar-demo__message"
    >
      {{ message }}
    </p>
    <p class="pro-table-toolbar-demo__hint">
      “备注”列默认通过 hide-in-table 隐藏，可在右上角列设置中重新打开；拖拽列设置中的行可以调整表格列顺序。
    </p>
  </div>
</template>

<style scoped>
.pro-table-toolbar-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-table-toolbar-demo__message,
.pro-table-toolbar-demo__hint {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}
</style>
