<script setup lang="ts">
import { Transfer } from '@universe-ui/vue'
import { ref } from 'vue'

const data = [
  { key: 'chenxi', label: '陈曦', description: '研发部 · 前端工程师' },
  { key: 'linan', label: '林安', description: '设计部 · 交互设计师' },
  { key: 'wangyu', label: '王禹', description: '研发部 · 后端工程师' },
  { key: 'sushen', label: '苏申', description: '设计部 · 视觉设计师' },
  { key: 'zhouxin', label: '周欣', description: '研发部 · 测试工程师' },
  { key: 'zhaoyun', label: '赵云', description: '市场部 · 品牌经理' },
]
const value = ref<string[]>(['chenxi', 'linan'])
const lastChange = ref('暂无变化')

function onChange(next: string[]) {
  lastChange.value = `最近变化：${next.join('、') || '无'}`
}
</script>

<template>
  <div class="transfer-interaction">
    <Transfer
      v-model="value"
      :data="data"
      :height="280"
      searchable
      search-placeholder="搜索成员"
      clear-text="清空"
      @change="onChange"
    />
    <p class="transfer-interaction__value">
      已选 {{ value.length }} 项 · {{ lastChange }}。点击左侧整行或复选框切换，标题复选框支持全选 / 半选。
    </p>
  </div>
</template>

<style scoped>
.transfer-interaction {
  box-sizing: border-box;
  width: 100%;
}

.transfer-interaction__value {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
