<script setup lang="ts">
import { Tab, Tabs } from '@universe-ui/vue'
import { ref } from 'vue'

const value = ref('overview')
</script>

<template>
  <div class="tabs-hit-area-demo">
    <Tabs
      v-model="value"
      overflow="none"
    >
      <Tab value="overview">
        概览
      </Tab>
      <Tab value="members">
        成员
      </Tab>
      <Tab value="settings">
        设置
      </Tab>
    </Tabs>
    <p class="tabs-hit-area-demo__hint">
      热区从标题上侧延伸到指示器下侧，宽度与标题文案一致；页签之间的间距不在热区内。
    </p>
  </div>
</template>

<style scoped>
.tabs-hit-area-demo {
  width: 100%;
}

.tabs-hit-area-demo__hint {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}
</style>
