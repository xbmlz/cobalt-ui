<script setup lang="ts">
import { Transfer } from '@universe-ui/vue'
import { ref } from 'vue'

const data = [
  {
    key: 'rd',
    label: '研发部',
    children: [
      { key: 'frontend', label: '前端组', description: '12 人' },
      { key: 'backend', label: '后端组', description: '18 人' },
      { key: 'qa', label: '质量组', description: '6 人' },
    ],
  },
  {
    key: 'design',
    label: '设计部',
    children: [
      { key: 'interaction', label: '交互组', description: '5 人' },
      { key: 'visual', label: '视觉组', description: '7 人' },
    ],
  },
]
const value = ref<string[]>(['frontend', 'interaction'])
</script>

<template>
  <div class="transfer-scope">
    <Transfer
      v-model="value"
      :data="data"
      searchable
      sortable
      :titles="['可选团队', '已选团队']"
      :height="300"
      clear-text="清空"
      search-placeholder="搜索团队"
    />
    <p class="transfer-scope__hint">
      已实现搜索、全选 / 半选、移除与清空、标题配置、树形选项、已选项拖拽排序、固定头部与列表滚动；右侧手柄可调整顺序。
    </p>
  </div>
</template>

<style scoped>
.transfer-scope {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.transfer-scope__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
