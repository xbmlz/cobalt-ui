<script setup lang="ts">
import { Transfer } from '@universe-ui/vue'
import { ref } from 'vue'

const data = [
  { key: 'design', label: '设计系统', description: '组件与规范' },
  { key: 'vue', label: 'Vue 组件库', description: 'Vue 3 + TypeScript' },
  { key: 'icon', label: '图标库', description: 'IconPark 图标集' },
  { key: 'legacy', label: '旧版规范', description: '已停止维护', disabled: true },
]
const value = ref<string[]>(['design'])
</script>

<template>
  <div class="transfer-anatomy">
    <Transfer
      v-model="value"
      :data="data"
      searchable
      :titles="['全部选项', '已选']"
      :height="260"
    />
    <p class="transfer-anatomy__hint">
      左侧栏为全部可选项，顶部是搜索框与带全选复选框的标题；右侧栏为已选项，标题含数量与清空按钮，每行带关闭按钮。
    </p>
  </div>
</template>

<style scoped>
.transfer-anatomy {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.transfer-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
