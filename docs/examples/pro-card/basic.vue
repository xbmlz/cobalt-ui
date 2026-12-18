<script setup lang="ts">
import type { ProCardTab } from '@universe-ui/pro'
import { ProCard } from '@universe-ui/pro'
import { Button, Tag } from '@universe-ui/vue'
import { ref } from 'vue'

const tabs: ProCardTab[] = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'archived', label: '归档', disabled: true },
]

const activeTab = ref('overview')
</script>

<template>
  <div class="pro-card-demo">
    <ProCard
      v-model:active-tab="activeTab"
      title="设计系统更新"
      subtitle="版本 2.6 · 2026-12-18"
      avatar="/photos/photo-1.svg"
      collapsible
      :tabs="tabs"
    >
      <template #extra>
        <Tag
          size="sm"
          color="green"
        >
          进行中
        </Tag>
      </template>
      <template #tab-overview>
        <p class="pro-card-demo__text">
          组件规范、Token 与文档站同步更新，ProCard 支持折叠、标签页和异步加载状态。
        </p>
      </template>
      <template #tab-activity>
        <p class="pro-card-demo__text">
          10:30 更新 3 个组件文档；09:12 新增设计 Token 说明。
        </p>
      </template>
      <template #footer>
        更新人：林安
      </template>
      <template #actions>
        <Button
          size="sm"
          type="primary"
        >
          查看详情
        </Button>
      </template>
    </ProCard>

    <ProCard
      title="加载中"
      loading
    />
  </div>
</template>

<style scoped>
.pro-card-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  align-items: start;
}

.pro-card-demo__text {
  margin: 0;
  color: var(--ud-color-text);
  font-size: 14px;
  line-height: 22px;
}
</style>
