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
      { value: 'infra', label: '基础架构' },
    ],
  },
]
const checked = ref<string[]>(['pm', 'web'])
const single = ref<string | null>(null)
</script>

<template>
  <div class="tree-scope">
    <div class="tree-scope__item">
      <span class="tree-scope__label">勾选型多选 · 搜索 · 标签折叠 · node 插槽</span>
      <TreeSelect
        v-model="checked"
        :options="options"
        multiple
        checkable
        searchable
        clearable
        :max-tag-count="1"
        placeholder="请选择部门"
      >
        <template #node="{ option }">
          <span class="tree-scope__node">
            <span
              class="tree-scope__dot"
              aria-hidden="true"
            />
            {{ option.label }}
          </span>
        </template>
      </TreeSelect>
    </div>
    <div class="tree-scope__item">
      <span class="tree-scope__label">必填与错误状态</span>
      <TreeSelect
        v-model="single"
        :options="options"
        size="sm"
        required
        error
        label="负责部门"
        placeholder="请选择部门"
        message="请选择负责部门"
      />
    </div>
    <p class="tree-scope__hint">
      还支持基础单选 / 多选、已选层级展开、清除与三种尺寸；搜索为本地同步过滤。
    </p>
  </div>
</template>

<style scoped>
.tree-scope {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 16px;
}

.tree-scope__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tree-scope :deep(.ud-tree-select) {
  width: 380px;
  max-width: 100%;
}

.tree-scope__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.tree-scope__node {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.tree-scope__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ud-color-brand);
}

.tree-scope__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
