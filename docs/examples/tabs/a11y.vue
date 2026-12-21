<script setup lang="ts">
import { Tab, Tabs } from '@universe-ui/vue'
import { ref } from 'vue'

const active = ref('overview')
</script>

<template>
  <div class="tabs-a11y">
    <Tabs
      v-model="active"
      divider
      overflow="none"
    >
      <Tab value="overview">概览</Tab>
      <Tab value="analytics" disabled>数据（禁用）</Tab>
      <Tab value="members">成员</Tab>
      <Tab value="settings">设置</Tab>
    </Tabs>
    <div class="tabs-a11y__panel">
      <p class="tabs-a11y__current">
        当前选中：{{ active }}
      </p>
      <p class="tabs-a11y__hint">
        按 Tab 聚焦当前页签后，可用 ← / → 在可用页签间循环，Home / End 跳到首尾，Enter / Space 选中；禁用页签会被跳过。
      </p>
    </div>
  </div>
</template>

<style scoped>
.tabs-a11y {
  width: 100%;
}

.tabs-a11y__panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
  padding: 16px;
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-1);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.tabs-a11y__current {
  margin: 0;
  color: var(--ud-color-text);
}

.tabs-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
