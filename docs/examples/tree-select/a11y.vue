<script setup lang="ts">
import { TreeSelect } from '@universe-ui/vue'
import { ref } from 'vue'

const options = [
  {
    value: 'product',
    label: '产品部',
    children: [
      { value: 'pm', label: '产品组' },
      { value: 'design', label: '设计组' },
    ],
  },
  {
    value: 'tech',
    label: '技术部',
    children: [
      { value: 'web', label: '前端组' },
      { value: 'infra', label: '基础架构', disabled: true },
    ],
  },
]
const value = ref<string[]>(['pm'])
const expanded = ref(false)
</script>

<template>
  <div class="tree-a11y">
    <TreeSelect
      v-model="value"
      :options="options"
      multiple
      searchable
      label="选择部门"
      placeholder="请选择部门"
      @visible-change="expanded = $event"
    />
    <p class="tree-a11y__state">
      aria-expanded：{{ expanded }}
    </p>
    <p class="tree-a11y__hint">
      选择框带 combobox 语义与 aria-expanded；聚焦后按 Enter / Space 展开，Escape 收起。树行与复选框是原生按钮，可通过 Tab 聚焦，禁用节点不可操作；当前未实现方向键树导航。
    </p>
  </div>
</template>

<style scoped>
.tree-a11y {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 8px;
}

.tree-a11y :deep(.ud-tree-select) {
  width: 360px;
  max-width: 100%;
}

.tree-a11y__state {
  margin: 4px 0 0;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.tree-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
