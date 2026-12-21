<script setup lang="ts">
import type { NavMenuItem } from '@universe-ui/vue'
import { Home, ListTwo, Mail, SettingTwo } from '@icon-park/vue-next'
import { Button, NavigationMenu } from '@universe-ui/vue'
import { ref } from 'vue'

const topItems: NavMenuItem[] = [
  { key: 'home', label: '首页' },
  { key: 'components', label: '组件', badge: 2 },
  { key: 'guide', label: '指南' },
  { key: 'team', label: '团队' },
]

const sideItems: NavMenuItem[] = [
  { key: 'home', label: '首页', icon: Home },
  {
    key: 'projects',
    label: '项目',
    icon: ListTwo,
    badge: 3,
    children: [
      {
        key: 'alpha',
        label: 'Alpha 项目',
        actions: [{ key: 'edit', label: '编辑项目' }],
        children: [
          { key: 'alpha-overview', label: '概览' },
          { key: 'alpha-settings', label: '项目设置' },
        ],
      },
      { key: 'beta', label: 'Beta 项目' },
    ],
  },
  {
    key: 'messages',
    label: '消息',
    icon: Mail,
    badge: 5,
    actions: [{ key: 'mark-read', label: '标记已读' }],
  },
  { key: 'settings', label: '设置', icon: SettingTwo },
]

const topSelected = ref('components')
const sideSelected = ref('alpha-overview')
const collapsed = ref(false)
const lastAction = ref('')
</script>

<template>
  <div class="nav-scope">
    <div class="nav-scope__top">
      <NavigationMenu
        v-model="topSelected"
        :items="topItems"
        :max-visible="3"
        more-text="更多"
        :auto-overflow="false"
      >
        <template #brand>
          <span class="nav-scope__brand">Universe</span>
        </template>
        <template #actions>
          <Button
            type="primary"
            size="sm"
          >
            新建
          </Button>
        </template>
      </NavigationMenu>
    </div>
    <div class="nav-scope__body">
      <div class="nav-scope__side">
        <NavigationMenu
          v-model="sideSelected"
          v-model:collapsed="collapsed"
          orientation="vertical"
          collapsible
          :items="sideItems"
          :default-expanded-keys="['projects', 'alpha']"
          @action="(item, action) => lastAction = `${item} / ${action}`"
        >
          <template #brand>
            <span class="nav-scope__brand">Universe</span>
          </template>
          <template #footer>
            <span
              v-if="!collapsed"
              class="nav-scope__footer"
            >v2.4</span>
          </template>
        </NavigationMenu>
      </div>
      <div class="nav-scope__main">
        <p class="nav-scope__text">
          顶部导航支持品牌 / 操作插槽、徽标与「更多」溢出；侧边导航支持收起、三级级联、操作按钮和底部插槽。
        </p>
        <p class="nav-scope__text">
          顶部选中：{{ topSelected }}；侧边选中：{{ sideSelected }}。
        </p>
        <p
          v-if="lastAction"
          class="nav-scope__log"
        >
          最近操作：{{ lastAction }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav-scope {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.nav-scope__top,
.nav-scope__body {
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.nav-scope__top {
  min-width: 0;
}

.nav-scope__body {
  display: flex;
  height: 320px;
  background: var(--ud-color-bg-1);
}

.nav-scope__side {
  flex: none;
}

.nav-scope__brand {
  color: var(--ud-color-brand-text);
  font-size: 16px;
  font-weight: var(--ud-font-weight-medium);
  line-height: 1;
}

.nav-scope__footer {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.nav-scope__main {
  flex: 1;
  min-width: 0;
  padding: 20px;
}

.nav-scope__text,
.nav-scope__log {
  margin: 0 0 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.nav-scope__log {
  color: var(--ud-color-brand-text);
}
</style>
