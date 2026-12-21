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
      {
        key: 'members',
        label: '成员',
        badge: 2,
      },
      { key: 'settings', label: '项目设置' },
    ],
  },
  {
    key: 'messages',
    label: '消息',
    icon: Mail,
    badge: 5,
    actions: [
      { key: 'mark-read', label: '标记已读' },
      { key: 'mute', label: '消息免打扰' },
    ],
  },
  { key: 'settings', label: '设置', icon: SettingTwo },
]

const selected = ref('overview')
const collapsed = ref(false)
const lastAction = ref('')
</script>

<template>
  <div class="nav-interaction">
    <div class="nav-interaction__side">
      <NavigationMenu
        v-model="selected"
        v-model:collapsed="collapsed"
        orientation="vertical"
        collapsible
        :items="items"
        @action="(itemKey, actionKey) => lastAction = `${itemKey} / ${actionKey}`"
      >
        <template #brand>
          <span class="nav-interaction__brand-wrap">
            <span class="nav-interaction__brand">U</span>
            <span
              v-if="!collapsed"
              class="nav-interaction__brand-name"
            >Universe</span>
          </span>
        </template>
      </NavigationMenu>
    </div>
    <div class="nav-interaction__main">
      <p class="nav-interaction__text">
        当前选中：{{ selected }}；侧边栏{{ collapsed ? '已收起' : '已展开' }}。
      </p>
      <p class="nav-interaction__text">
        初始选中项位于收起的「项目」下，父级会显示选中态；点击展开后高亮会落到「概览」。
      </p>
      <p class="nav-interaction__text">
        悬停或聚焦菜单项，右侧出现最多两个操作按钮；点击操作只触发 <code>action</code> 事件，不会改变选中项。
      </p>
      <p
        v-if="lastAction"
        class="nav-interaction__log"
      >
        最近操作：{{ lastAction }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.nav-interaction {
  display: flex;
  width: 100%;
  height: 420px;
  overflow: hidden;
  background: var(--ud-color-bg-1);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.nav-interaction__side {
  flex: none;
}

.nav-interaction__brand-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.nav-interaction__brand {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: var(--ud-color-text-inverse);
  font-size: 13px;
  font-weight: var(--ud-font-weight-medium);
  background: var(--ud-color-brand);
  border-radius: var(--ud-radius-s);
}

.nav-interaction__brand-name {
  overflow: hidden;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-h4);
  font-weight: var(--ud-font-weight-medium);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-interaction__main {
  flex: 1;
  min-width: 0;
  padding: 24px;
}

.nav-interaction__text,
.nav-interaction__log {
  margin: 0 0 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.nav-interaction__log {
  color: var(--ud-color-brand-text);
}
</style>
