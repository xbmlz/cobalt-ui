<script setup lang="ts">
import type { ProTableColumn, ProTableRequest } from '@universe-ui/pro'
import type { TableRow } from '@universe-ui/vue'
import { ProTable } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { ref } from 'vue'

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'amount', label: '月度预算', valueType: 'money', align: 'right' },
]

const rows: TableRow[] = [
  { id: 1, name: '林安', department: '设计', amount: 12800 },
  { id: 2, name: '周舟', department: '研发', amount: 15200 },
  { id: 3, name: '陈默', department: '市场', amount: 9800 },
]

const tableRef = ref<{ refresh: () => Promise<void> } | null>(null)
const failNext = ref(false)
const lastError = ref('')

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const request: ProTableRequest = async () => {
  await delay(240)
  if (failNext.value) {
    failNext.value = false
    throw new Error('模拟网络异常，请点击“重试”')
  }
  return {
    data: rows,
    total: rows.length,
  }
}

function simulateFailure() {
  failNext.value = true
  void tableRef.value?.refresh()
}

function retry() {
  void tableRef.value?.refresh()
}

function handleError(cause: unknown) {
  lastError.value = cause instanceof Error ? cause.message : String(cause)
}
</script>

<template>
  <div class="pro-table-error-demo">
    <div class="pro-table-error-demo__actions">
      <Button
        type="secondary"
        size="sm"
        @click="simulateFailure"
      >
        模拟请求失败
      </Button>
      <Button
        size="sm"
        @click="retry"
      >
        重试
      </Button>
    </div>
    <ProTable
      ref="tableRef"
      title="错误与重试"
      description="请求失败时在空状态中展示错误文案；新请求会中止旧请求并忽略过期响应。"
      :columns="columns"
      :request="request"
      :pagination="false"
      @error="handleError"
    />
    <p
      v-if="lastError"
      class="pro-table-error-demo__error"
    >
      最近一次错误：{{ lastError }}
    </p>
  </div>
</template>

<style scoped>
.pro-table-error-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-table-error-demo__actions {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.pro-table-error-demo__error {
  margin: 12px 0 0;
  color: var(--ud-color-danger-text);
  font-size: 13px;
  line-height: 20px;
}
</style>
