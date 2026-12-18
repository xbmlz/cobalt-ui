<script setup lang="ts">
import type { ProLayoutMenuItem } from '@universe-ui/pro'
import { ProLayout } from '@universe-ui/pro'
import { Avatar, Tag } from '@universe-ui/vue'
import { computed, ref } from 'vue'

const menuItems: ProLayoutMenuItem[] = [
  { key: 'dashboard', label: '工作台' },
  {
    key: 'members',
    label: '成员管理',
    children: [
      { key: 'members-list', label: '成员列表' },
      { key: 'members-roles', label: '角色权限' },
    ],
  },
  { key: 'settings', label: '系统设置' },
]

const selectedKey = ref('members-list')
const collapsed = ref(false)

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
  <div class="pro-layout-demo">
    <ProLayout
      v-model:selected-key="selectedKey"
      v-model:collapsed="collapsed"
      title="Universe"
      subtitle="Admin"
      :menu-items="menuItems"
      footer
    >
      <template #header-extra>
        <Avatar
          name="林安"
          size="28"
        />
        <span>林安</span>
      </template>
      <template #sider-footer>
        <Tag size="sm">
          v0.0.0
        </Tag>
      </template>
      <div class="pro-layout-demo__page">
        <h3>{{ pageTitle }}</h3>
        <p>当前选中项：{{ selectedKey }}</p>
      </div>
      <template #footer>
        Universe UI ProLayout
      </template>
    </ProLayout>
  </div>
</template>

<style scoped>
.pro-layout-demo {
  height: 520px;
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.pro-layout-demo__page {
  min-height: 220px;
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-layout-demo__page h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.pro-layout-demo__page p {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
}
</style>
