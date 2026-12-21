<script setup lang="ts">
import type { ProLayoutMenuItem, ProLayoutMode } from '@universe-ui/pro'
import { ProLayout } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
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

const layout = ref<ProLayoutMode>('side')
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
  <div class="pro-layout-mode-demo">
    <div class="pro-layout-mode-demo__controls">
      <Button
        size="sm"
        :type="layout === 'side' ? 'primary' : 'secondary'"
        @click="layout = 'side'"
      >
        侧栏布局
      </Button>
      <Button
        size="sm"
        :type="layout === 'top' ? 'primary' : 'secondary'"
        @click="layout = 'top'"
      >
        顶部布局
      </Button>
      <span class="pro-layout-mode-demo__hint">
        {{ layout === 'side' ? 'side：侧栏导航 + 固定侧栏' : 'top：隐藏侧栏，内容顶部显示面包屑' }}
      </span>
    </div>
    <div class="pro-layout-mode-demo__shell">
      <ProLayout
        v-model:selected-key="selectedKey"
        v-model:collapsed="collapsed"
        title="Universe"
        subtitle="Console"
        :layout="layout"
        :menu-items="menuItems"
        :fixed-header="true"
        :fixed-sider="layout === 'side'"
      >
        <div class="pro-layout-mode-demo__page">
          <h3>{{ pageTitle }}</h3>
          <p>当前布局：{{ layout }} · 当前选中：{{ selectedKey }}</p>
        </div>
      </ProLayout>
    </div>
  </div>
</template>

<style scoped>
.pro-layout-mode-demo__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.pro-layout-mode-demo__hint {
  color: var(--ud-color-text-secondary);
  font-size: 13px;
}

.pro-layout-mode-demo__shell {
  height: 360px;
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.pro-layout-mode-demo__page {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-layout-mode-demo__page h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.pro-layout-mode-demo__page p {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
}
</style>
