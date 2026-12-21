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
const value = ref<string[]>(['vue', 'token'])
</script>

<template>
  <div class="transfer-title-count">
    <Transfer
      v-model="value"
      :data="data"
      :titles="['全部资源', '已选资源']"
      :height="280"
      searchable
      search-placeholder="搜索资源"
      clear-text="清空"
    />
    <p class="transfer-title-count__value">
      titles 替换两侧标题；左侧计数显示当前搜索结果内的已选 / 总数，右侧显示全部已选数量。
    </p>
  </div>
</template>

<style scoped>
.transfer-title-count {
  box-sizing: border-box;
  width: 100%;
}

.transfer-title-count__value {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
