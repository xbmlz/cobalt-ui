<script setup lang="ts">
import type { NavMenuItem } from '@universe-ui/vue'
import { Home, ListTwo, Mail, SettingTwo } from '@icon-park/vue-next'
import { NavigationMenu } from '@universe-ui/vue'
import { ref } from 'vue'

const items: NavMenuItem[] = [
  { key: 'home', label: '首页', icon: Home },
  {
    key: 'projects',
    label: '项目',
    icon: ListTwo,
    badge: 3,
    children: [
      { key: 'overview', label: '概览' },
      { key: 'members', label: '成员', badge: 2 },
    ],
  },
  { key: 'messages', label: '消息', icon: Mail, badge: 5 },
  { key: 'settings', label: '设置', icon: SettingTwo },
]

const selected = ref('overview')
const collapsed = ref(false)
</script>

<template>
  <div class="nav-anatomy">
    <div class="nav-anatomy__side">
      <NavigationMenu
        v-model="selected"
        v-model:collapsed="collapsed"
        orientation="vertical"
        collapsible
        :items="items"
        :default-expanded-keys="['projects']"
      >
        <template #brand>
          <span class="nav-anatomy__brand-wrap">
            <span class="nav-anatomy__brand">U</span>
            <span
              v-if="!collapsed"
              class="nav-anatomy__brand-name"
            >Universe</span>
          </span>
        </template>
        <template #footer>
          <span
            v-if="!collapsed"
            class="nav-anatomy__footer"
          >v2.4</span>
        </template>
      </NavigationMenu>
    </div>
    <div class="nav-anatomy__main">
      <p class="nav-anatomy__text">
        品牌区、带图标与徽标的一级导航、可展开的二级导航，以及底部展开 / 收起按钮。
      </p>
      <p class="nav-anatomy__text">
        当前选中：{{ selected }}；侧边栏{{ collapsed ? '已收起' : '已展开' }}。
      </p>
    </div>
  </div>
</template>

<style scoped>
.nav-anatomy {
  display: flex;
  width: 100%;
  height: 320px;
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-1);
}

.nav-anatomy__side {
  flex: none;
}

.nav-anatomy__brand-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.nav-anatomy__brand {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-brand);
  color: var(--ud-color-text-inverse);
  font-size: 13px;
  font-weight: var(--ud-font-weight-medium);
}

.nav-anatomy__brand-name {
  overflow: hidden;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-h4);
  font-weight: var(--ud-font-weight-medium);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-anatomy__footer {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.nav-anatomy__main {
  flex: 1;
  min-width: 0;
  padding: 24px;
}

.nav-anatomy__text {
  margin: 0 0 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
