<script setup lang="ts">
import type { ProLayoutMenuItem } from '@universe-ui/pro'
import { ProLayout } from '@universe-ui/pro'
import { Avatar } from '@universe-ui/vue'
import { computed, ref } from 'vue'

const menuItems: ProLayoutMenuItem[] = [
  { key: 'dashboard', label: '工作台' },
  {
    key: 'projects',
    label: '项目',
    children: [
      { key: 'projects-list', label: '项目列表' },
      { key: 'projects-archive', label: '归档项目' },
    ],
  },
  { key: 'members', label: '成员' },
  { key: 'settings', label: '设置' },
]

const selectedKey = ref('projects-list')

function findLabel(items: ProLayoutMenuItem[], key: string): string | undefined {
  for (const item of items) {
    if (item.key === key)
      return item.label
    if (item.children) {
      const label = findLabel(item.children, key)
      if (label)
        return label
    }
  }
}

const pageTitle = computed(() => findLabel(menuItems, selectedKey.value) ?? '工作台')
</script>

<template>
  <div class="pro-layout-top-demo">
    <ProLayout
      v-model:selected-key="selectedKey"
      title="Universe"
      subtitle="Console"
      layout="top"
      :menu-items="menuItems"
      fixed-header
    >
      <template #header-extra>
        <Avatar
          name="林安"
          size="28"
        />
        <span>林安</span>
      </template>
      <div class="pro-layout-top-demo__page">
        <h3>{{ pageTitle }}</h3>
        <p>当前选中：{{ selectedKey }}</p>
      </div>
    </ProLayout>
  </div>
</template>

<style scoped>
.pro-layout-top-demo {
  height: 360px;
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.pro-layout-top-demo__page {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-layout-top-demo__page h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.pro-layout-top-demo__page p {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
}
</style>
