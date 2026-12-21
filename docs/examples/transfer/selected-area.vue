<script setup lang="ts">
import { Transfer } from '@universe-ui/vue'
import { ref } from 'vue'

const data = [
  { key: 'chenxi', label: '陈曦', description: '研发部 · 前端工程师' },
  { key: 'linan', label: '林安', description: '设计部 · 交互设计师' },
  { key: 'wangyu', label: '王禹', description: '研发部 · 后端工程师' },
  { key: 'sushen', label: '苏申', description: '设计部 · 视觉设计师' },
]
const value = ref<string[]>(['chenxi', 'linan'])
</script>

<template>
  <div class="transfer-selected-area">
    <Transfer
      v-model="value"
      :data="data"
      :height="260"
      clear-text="清空"
    />
    <p class="transfer-selected-area__value">
      已选区平铺展示已选项，每行带标题、辅助文字与关闭按钮；「清空」可移除全部已选项。
    </p>
  </div>
</template>

<style scoped>
.transfer-selected-area {
  box-sizing: border-box;
  width: 100%;
}

.transfer-selected-area__value {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
