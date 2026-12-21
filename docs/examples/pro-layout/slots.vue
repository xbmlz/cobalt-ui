<script setup lang="ts">
import type { ProLayoutMenuItem } from '@universe-ui/pro'
import { ProLayout } from '@universe-ui/pro'
import { Avatar, Tag } from '@universe-ui/vue'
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
  { key: 'settings', label: '系统设置' },
]

const selectedKey = ref('members-list')
const collapsed = ref(false)
</script>

<template>
  <div class="pro-layout-slots-demo">
    <ProLayout
      v-model:selected-key="selectedKey"
      v-model:collapsed="collapsed"
      :menu-items="menuItems"
      footer
    >
      <template #logo="{ collapsed: isCollapsed }">
        <span class="pro-layout-slots-demo__logo">
          {{ isCollapsed ? 'U' : 'Ui' }}
        </span>
      </template>
      <template #title="{ collapsed: isCollapsed }">
        <span
          v-if="!isCollapsed"
          class="pro-layout-slots-demo__brand"
        >
          Universe Pro
        </span>
      </template>
      <template #header-extra>
        <Avatar
          name="林安"
          size="28"
        />
        <span>林安</span>
      </template>
      <template #sider-footer="{ collapsed: isCollapsed }">
        <Tag
          v-if="!isCollapsed"
          size="sm"
        >
          v2.6
        </Tag>
        <span
          v-else
          class="pro-layout-slots-demo__dot"
        >·</span>
      </template>
      <div class="pro-layout-slots-demo__page">
        <h3>插槽示例</h3>
        <p>当前 collapsed：{{ collapsed }}</p>
        <p>点击页头左侧按钮折叠侧栏，可观察 logo、title 与 sider-footer 插槽的 collapsed 作用域参数。</p>
      </div>
      <template #footer>
        <span>Universe UI · ProLayout 页脚插槽</span>
      </template>
    </ProLayout>
  </div>
</template>

<style scoped>
.pro-layout-slots-demo {
  height: 420px;
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.pro-layout-slots-demo__logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-brand-subtle);
  color: var(--ud-color-brand-text);
  font-size: 13px;
  font-weight: 600;
}

.pro-layout-slots-demo__brand {
  color: var(--ud-color-text);
  font-weight: 600;
}

.pro-layout-slots-demo__dot {
  color: var(--ud-color-text-secondary);
}

.pro-layout-slots-demo__page {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-layout-slots-demo__page h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.pro-layout-slots-demo__page p {
  margin: 0 0 6px;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
}
</style>
