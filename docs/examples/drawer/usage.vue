<script setup lang="ts">
import { Button, Drawer } from '@universe-ui/vue'
import { ref } from 'vue'

const open = ref(false)
const compact = ref(false)
</script>

<template>
  <div class="drawer-usage">
    <div
      class="drawer-usage__page"
      :class="{ 'is-compact': compact }"
    >
      <div class="drawer-usage__head">
        <span class="drawer-usage__title">页面内容</span>
        <Button
          type="secondary"
          @click="open = true"
        >
          界面设置
        </Button>
      </div>
      <p class="drawer-usage__text">
        通过右侧抽屉调整当前页面的展示样式，修改会立即作用到父窗体内容。
      </p>
    </div>

    <Drawer
      v-model:open="open"
      title="界面设置"
      description="按需呼出附加面板，调整当前页面的展示样式。"
      cancel-text="取消"
      ok-text="完成"
    >
      <div class="drawer-usage__field">
        <span class="drawer-usage__label">内容密度</span>
        <div class="ud-demo-row">
          <Button
            :type="!compact ? 'primary' : 'secondary'"
            @click="compact = false"
          >
            舒适
          </Button>
          <Button
            :type="compact ? 'primary' : 'secondary'"
            @click="compact = true"
          >
            紧凑
          </Button>
        </div>
      </div>
    </Drawer>
  </div>
</template>

<style scoped>
.drawer-usage {
  box-sizing: border-box;
  width: 100%;
}

.drawer-usage__page {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.drawer-usage__page.is-compact {
  gap: 4px;
  padding: 12px 24px;
}

.drawer-usage__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.drawer-usage__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-h4);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-h4);
}

.drawer-usage__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.drawer-usage__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.drawer-usage__label {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}
</style>
