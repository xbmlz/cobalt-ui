<script setup lang="ts">
import { TreeSelect } from '@universe-ui/vue'
import { ref } from 'vue'

const options = [
  {
    value: 'product',
    label: '产品与体验设计中心',
    children: [
      { value: 'interaction', label: '交互设计组 · 企业协同与效率产品线' },
      { value: 'visual', label: '视觉设计组 · 品牌与设计语言' },
    ],
  },
  {
    value: 'tech',
    label: '技术研发中心',
    children: [
      { value: 'frontend', label: '前端架构组 · 组件库与基础工程' },
      { value: 'backend', label: '服务端研发组 · 数据与集成平台' },
    ],
  },
]

const single = ref<string | null>('interaction')
const multi = ref<string[]>([
  'interaction',
  'visual',
  'frontend',
  'backend',
])
</script>

<template>
  <div class="tree-panel">
    <div class="tree-panel__item">
      <span class="tree-panel__label">单选：长文本下拉面板最宽 420px</span>
      <TreeSelect
        v-model="single"
        :options="options"
        placeholder="请选择团队"
      />
    </div>
    <div class="tree-panel__item">
      <span class="tree-panel__label">多选：标签自动换行，maxTagCount 折叠为 +N</span>
      <TreeSelect
        v-model="multi"
        :options="options"
        multiple
        :max-tag-count="2"
        placeholder="请选择团队"
      />
    </div>
    <p class="tree-panel__hint">
      选择框最小宽度 240px、最大 600px；多选标签超出后自动换行，面板最大高度 256px，内容超出时树区域滚动。
    </p>
  </div>
</template>

<style scoped>
.tree-panel {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 20px;
}

.tree-panel__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tree-panel__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.tree-panel__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
