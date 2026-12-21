<script setup lang="ts">
import { Transfer } from '@universe-ui/vue'
import { ref } from 'vue'

const data = [
  { key: 'design', label: '设计系统', description: 'Figma 组件与规范' },
  { key: 'vue', label: 'Vue 组件库', description: 'Vue 3 + TypeScript' },
  { key: 'react', label: 'React 组件库', description: 'React 18' },
  { key: 'icon', label: '图标库', description: 'IconPark 图标集' },
  { key: 'token', label: 'Design Token', description: '颜色、字体与间距' },
  { key: 'theme', label: '主题定制', description: '亮色与暗色' },
]
const value = ref<string[]>(['theme'])
</script>

<template>
  <div class="transfer-module-search">
    <Transfer
      v-model="value"
      :data="data"
      :height="280"
      searchable
      search-placeholder="搜索全部选项"
      clear-text="清空"
    />
    <p class="transfer-module-search__value">
      搜索只过滤左侧全部选项，右侧已选项保持完整；清空关键词即可恢复完整列表。
    </p>
  </div>
</template>

<style scoped>
.transfer-module-search {
  box-sizing: border-box;
  width: 100%;
}

.transfer-module-search__value {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
