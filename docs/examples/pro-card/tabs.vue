<script setup lang="ts">
import type { ProCardTab } from '@universe-ui/pro'
import { ProCard } from '@universe-ui/pro'
import { ref } from 'vue'

const tabs: ProCardTab[] = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'settings', label: '设置' },
  { key: 'archived', label: '归档', disabled: true },
]

const activeTab = ref('overview')
const lastChange = ref('尚未切换')
</script>

<template>
  <div class="pro-card-tabs-demo">
    <ProCard
      v-model:active-tab="activeTab"
      title="项目协作空间"
      subtitle="标签页内容可通过 #tab-{key} 插槽区分"
      :tabs="tabs"
      @tab-change="(key) => lastChange = `tabChange：${key}`"
    >
      <template #tab-overview>
        <p class="pro-card-tabs-demo__text">
          概览内容：当前版本包含 12 个组件与 3 份设计规范。
        </p>
      </template>
      <template #tab-activity>
        <p class="pro-card-tabs-demo__text">
          动态内容：林安更新了 ProCard 文档，周舟提交了表格性能优化。
        </p>
      </template>
      <p class="pro-card-tabs-demo__text">
        默认插槽内容：未提供 #tab-{key} 插槽时回退到这里。
      </p>
      <template #footer>
        当前标签：{{ activeTab }} · {{ lastChange }}
      </template>
    </ProCard>
  </div>
</template>

<style scoped>
.pro-card-tabs-demo__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
  line-height: 22px;
}
</style>
