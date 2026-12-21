<script setup lang="ts">
import type { NavMenuItem } from '@universe-ui/vue'
import { NavigationMenu } from '@universe-ui/vue'
import { ref } from 'vue'

const items: NavMenuItem[] = [
  { key: 'home', label: '首页' },
  { key: 'components', label: '组件' },
  { key: 'guide', label: '指南' },
]

const selected = ref('components')
</script>

<template>
  <div class="nav-usage">
    <div class="nav-usage__bar">
      <NavigationMenu
        v-model="selected"
        :items="items"
        :auto-overflow="false"
      >
        <template #brand>
          <span class="nav-usage__brand">Universe</span>
        </template>
      </NavigationMenu>
    </div>
    <p class="nav-usage__hint">
      顶部导航承载全局分类，当前选中：{{ selected }}
    </p>
  </div>
</template>

<style scoped>
.nav-usage {
  width: 100%;
  min-width: 0;
}

.nav-usage__bar {
  overflow: hidden;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.nav-usage__brand {
  color: var(--ud-color-brand-text);
  font-size: 18px;
  font-weight: var(--ud-font-weight-medium);
  line-height: 1;
}

.nav-usage__hint {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
