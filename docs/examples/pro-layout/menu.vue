<script setup lang="ts">
import type { ProLayoutMenuItem } from '@universe-ui/pro'
import { ProLayout } from '@universe-ui/pro'
import { computed, h, ref } from 'vue'

const DashboardIcon = () => h('svg', {
  viewBox: '0 0 16 16',
  width: '16',
  height: '16',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.5',
  'aria-hidden': 'true',
}, [
  h('rect', { x: 2, y: 2, width: 5, height: 5, rx: 1 }),
  h('rect', { x: 9, y: 2, width: 5, height: 5, rx: 1 }),
  h('rect', { x: 2, y: 9, width: 5, height: 5, rx: 1 }),
  h('rect', { x: 9, y: 9, width: 5, height: 5, rx: 1 }),
])

const MembersIcon = () => h('svg', {
  viewBox: '0 0 16 16',
  width: '16',
  height: '16',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.5',
  'aria-hidden': 'true',
}, [
  h('circle', { cx: 6, cy: 5, r: 2.5 }),
  h('path', { d: 'M2 13c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5' }),
  h('circle', { cx: 11.5, cy: 5.5, r: 1.8 }),
  h('path', { d: 'M10.5 9.6c2 .2 3.5 1.5 3.5 3.4' }),
])

const ReportsIcon = () => h('svg', {
  viewBox: '0 0 16 16',
  width: '16',
  height: '16',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.5',
  'aria-hidden': 'true',
}, [
  h('path', { d: 'M2 13h12' }),
  h('path', { d: 'M4 13V8' }),
  h('path', { d: 'M8 13V4' }),
  h('path', { d: 'M12 13V6' }),
])

const SettingsIcon = () => h('svg', {
  viewBox: '0 0 16 16',
  width: '16',
  height: '16',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.5',
  'aria-hidden': 'true',
}, [
  h('circle', { cx: 8, cy: 8, r: 2.2 }),
  h('path', { d: 'M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.8 3.8l1 1M11.2 11.2l1 1M12.2 3.8l-1 1M4.8 11.2l-1 1' }),
])

const menuItems: ProLayoutMenuItem[] = [
  { key: 'dashboard', label: '工作台', icon: DashboardIcon },
  {
    key: 'members',
    label: '成员管理',
    icon: MembersIcon,
    children: [
      { key: 'members-list', label: '成员列表' },
      { key: 'members-roles', label: '角色权限' },
      { key: 'members-invite', label: '邀请记录', disabled: true },
    ],
  },
  {
    key: 'reports',
    label: '数据报表',
    icon: ReportsIcon,
    children: [
      { key: 'reports-overview', label: '概览' },
      { key: 'reports-export', label: '导出任务' },
    ],
  },
  { key: 'settings', label: '系统设置', icon: SettingsIcon, disabled: true },
]

const selectedKey = ref('members-list')
const lastClick = ref('尚未点击菜单')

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

function onMenuClick(key: string, item: ProLayoutMenuItem) {
  lastClick.value = `menuClick：${key}（${item.label}）`
}
</script>

<template>
  <div class="pro-layout-menu-demo">
    <ProLayout
      v-model:selected-key="selectedKey"
      title="Universe"
      subtitle="Menu"
      :menu-items="menuItems"
      :default-open-keys="['reports']"
      @menu-click="onMenuClick"
    >
      <div class="pro-layout-menu-demo__page">
        <h3>{{ pageTitle }}</h3>
        <p>当前选中：{{ selectedKey }}</p>
        <p>{{ lastClick }}</p>
        <p>点击父级可展开或收起子菜单，折叠侧栏后含子项的菜单改为浮层展开。</p>
      </div>
    </ProLayout>
  </div>
</template>

<style scoped>
.pro-layout-menu-demo {
  height: 380px;
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.pro-layout-menu-demo__page {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-layout-menu-demo__page h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.pro-layout-menu-demo__page p {
  margin: 0 0 6px;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
}
</style>
