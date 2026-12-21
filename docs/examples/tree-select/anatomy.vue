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
const single = ref<string | null>('frontend')
const multiple = ref<string[]>(['frontend', 'backend'])
</script>

<template>
  <div class="tree-anatomy">
    <div class="tree-anatomy__item">
      <span class="tree-anatomy__label">箭头 + 文本（单选）</span>
      <TreeSelect
        v-model="single"
        :options="options"
        placeholder="请选择节点"
      />
    </div>
    <div class="tree-anatomy__item">
      <span class="tree-anatomy__label">箭头 + 文本 + 复选框（多选）</span>
      <TreeSelect
        v-model="multiple"
        :options="options"
        multiple
        placeholder="请选择节点"
      />
    </div>
    <p class="tree-anatomy__hint">
      节点包含子级时显示展开箭头；文本描述选项内容；多选时每行显示复选框，展开面板即可查看。当前文本仅支持纯文本，可用 node 插槽扩展图标或头像。
    </p>
  </div>
</template>

<style scoped>
.tree-anatomy {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 16px;
}

.tree-anatomy__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tree-anatomy :deep(.ud-tree-select) {
  width: 360px;
  max-width: 100%;
}

.tree-anatomy__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.tree-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
