<script setup lang="ts">
import { Tab, Tabs } from '@universe-ui/vue'
import { ref } from 'vue'

const defaultActive = ref('a')
const customActive = ref('a')
</script>

<template>
  <div class="tabs-theme">
    <div class="tabs-theme__row">
      <span class="tabs-theme__label">默认变量</span>
      <Tabs
        v-model="defaultActive"
        divider
        overflow="none"
      >
        <Tab value="a">Tab 1</Tab>
        <Tab value="b">Tab 2</Tab>
        <Tab value="c">Tab 3</Tab>
      </Tabs>
    </div>
    <div class="tabs-theme__row">
      <span class="tabs-theme__label">自定义变量</span>
      <Tabs
        v-model="customActive"
        class="tabs-theme__custom"
        divider
        overflow="none"
      >
        <Tab value="a">Tab 1</Tab>
        <Tab value="b">Tab 2</Tab>
        <Tab value="c">Tab 3</Tab>
      </Tabs>
    </div>
    <p class="tabs-theme__hint">
      通过覆盖 --ud-tabs-gap、--ud-tabs-bottom、--ud-tabs-indicator-height 与 --ud-tabs-color-active 调整页签间距、指示器与选中色。
    </p>
  </div>
</template>

<style scoped>
.tabs-theme {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 24px;
}

.tabs-theme__row {
  display: flex;
  align-items: center;
  gap: 24px;
  min-width: 0;
}

.tabs-theme__label {
  flex: none;
  width: 88px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
}

.tabs-theme__custom {
  --ud-tabs-gap: 16px;
  --ud-tabs-bottom: 8px;
  --ud-tabs-indicator-height: 4px;
  --ud-tabs-color-active: var(--ud-color-success-text);
}

.tabs-theme__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
