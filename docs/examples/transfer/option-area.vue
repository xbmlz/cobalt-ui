<script setup lang="ts">
import { Transfer } from '@universe-ui/vue'
import { ref } from 'vue'

const data = [
  { key: 'design-system', label: '设计系统', description: 'Figma 组件与规范' },
  { key: 'vue-lib', label: 'Vue 组件库', description: 'Vue 3 + TypeScript' },
  { key: 'react-lib', label: 'React 组件库', description: 'React 18' },
  { key: 'legacy', label: '旧版组件库', description: '已停止维护，不可选', disabled: true },
]
const value = ref<string[]>(['design-system'])
</script>

<template>
  <div class="transfer-option-area">
    <Transfer
      v-model="value"
      :data="data"
      :height="260"
    />
    <p class="transfer-option-area__value">
      选项区默认展示复选框、标题与辅助文字；禁用项不可勾选。
    </p>
  </div>
</template>

<style scoped>
.transfer-option-area {
  box-sizing: border-box;
  width: 100%;
}

.transfer-option-area__value {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
