<script setup lang="ts">
import type { ProLayoutBreadcrumbItem, ProLayoutMenuItem } from '@universe-ui/pro'
import { ProLayout } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { ref } from 'vue'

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
  {
    key: 'settings',
    label: '系统设置',
    children: [
      { key: 'settings-profile', label: '个人资料' },
      { key: 'settings-security', label: '安全设置' },
    ],
  },
]

const customBreadcrumb: ProLayoutBreadcrumbItem[] = [
  { key: 'home', title: '首页', href: '/' },
  { key: 'members', title: '成员管理' },
  { key: 'members-roles', title: '角色权限' },
]

const mode = ref<'auto' | 'custom' | 'hidden'>('auto')
const selectedKey = ref('members-roles')
</script>

<template>
  <div class="pro-layout-breadcrumb-demo">
    <div class="pro-layout-breadcrumb-demo__controls">
      <Button
        size="sm"
        :type="mode === 'auto' ? 'primary' : 'secondary'"
        @click="mode = 'auto'"
      >
        自动生成
      </Button>
      <Button
        size="sm"
        :type="mode === 'custom' ? 'primary' : 'secondary'"
        @click="mode = 'custom'"
      >
        手动覆盖
      </Button>
      <Button
        size="sm"
        :type="mode === 'hidden' ? 'primary' : 'secondary'"
        @click="mode = 'hidden'"
      >
        隐藏面包屑
      </Button>
    </div>
    <div class="pro-layout-breadcrumb-demo__shell">
      <ProLayout
        v-model:selected-key="selectedKey"
        title="Universe"
        subtitle="Breadcrumb"
        :menu-items="menuItems"
        :breadcrumb="mode === 'custom' ? customBreadcrumb : undefined"
        :show-breadcrumb="mode !== 'hidden'"
      >
        <div class="pro-layout-breadcrumb-demo__page">
          <h3>面包屑示例</h3>
          <p>当前选中：{{ selectedKey }}</p>
          <p>
            {{
              mode === 'auto'
                ? '未传 breadcrumb 时，根据 selectedKey 在菜单树中的路径自动生成。'
                : mode === 'custom'
                  ? '传入 breadcrumb 数组时覆盖自动生成的面包屑。'
                  : 'showBreadcrumb 为 false 时隐藏面包屑。'
            }}
          </p>
        </div>
      </ProLayout>
    </div>
  </div>
</template>

<style scoped>
.pro-layout-breadcrumb-demo__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.pro-layout-breadcrumb-demo__shell {
  height: 320px;
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.pro-layout-breadcrumb-demo__page {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-layout-breadcrumb-demo__page h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.pro-layout-breadcrumb-demo__page p {
  margin: 0 0 6px;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
}
</style>
