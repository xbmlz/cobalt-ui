<script setup lang="ts">
import { Tab, Tabs } from '@universe-ui/vue'
import { ref } from 'vue'

const value = ref('design')
</script>

<template>
  <div class="tabs-capsule-states-demo">
    <Tabs
      v-model="value"
      variant="capsule"
      overflow="none"
    >
      <Tab value="design">
        设计
      </Tab>
      <Tab
        value="develop"
        disabled
      >
        研发（禁用）
      </Tab>
      <Tab value="pm">
        产品
      </Tab>
    </Tabs>
    <p class="tabs-capsule-states-demo__hint">
      选中项使用品牌浅底与品牌文字；禁用项保留灰色底且不响应点击与键盘。
    </p>
  </div>
</template>

<style scoped>
.tabs-capsule-states-demo {
  width: 100%;
}

.tabs-capsule-states-demo__hint {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}
</style>
