<script setup lang="ts">
import { TreeSelect } from '@universe-ui/vue'
import { ref } from 'vue'

const options = [
  {
    value: 'tech',
    label: '技术部',
    children: [
      { value: 'frontend', label: '前端组' },
      { value: 'backend', label: '后端组' },
    ],
  },
  {
    value: 'design',
    label: '设计部',
    children: [
      { value: 'interaction', label: '交互组' },
      { value: 'visual', label: '视觉组' },
    ],
  },
]
const value = ref<string | null>('interaction')
</script>

<template>
  <div class="tree-usage">
    <TreeSelect
      v-model="value"
      :options="options"
      label="所属团队"
      placeholder="请选择团队"
      clearable
    />
    <p class="tree-usage__hint">
      基础树选择中父级与子级相互独立：选中父级不会自动选中子级；再次打开会展开到已选层级。
    </p>
  </div>
</template>

<style scoped>
.tree-usage {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.tree-usage :deep(.ud-tree-select) {
  width: 360px;
  max-width: 100%;
}

.tree-usage__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
