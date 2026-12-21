<script setup lang="ts">
import { Transfer } from '@universe-ui/vue'
import { ref } from 'vue'

const data = [
  { key: 'a', label: '可选项 A', description: '支持 Tab 聚焦' },
  { key: 'b', label: '可选项 B', description: '当前已选' },
  { key: 'c', label: '禁用项 C', description: '不可操作', disabled: true },
  { key: 'd', label: '可选项 D' },
]
const value = ref<string[]>(['b'])
</script>

<template>
  <div class="transfer-a11y">
    <Transfer
      v-model="value"
      :data="data"
      searchable
      :height="260"
      search-placeholder="搜索选项"
    />
    <p class="transfer-a11y__hint">
      按 Tab 依次聚焦搜索框、左侧选项行与全选按钮、右侧关闭按钮；所有行都是原生按钮，禁用项不可聚焦也不可切换。当前未提供列表方向键导航。
    </p>
  </div>
</template>

<style scoped>
.transfer-a11y {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.transfer-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
