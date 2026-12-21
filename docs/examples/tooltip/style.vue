<script setup lang="ts">
import { Button, Tooltip } from '@universe-ui/vue'
</script>

<template>
  <div class="tooltip-style">
    <div class="ud-demo-row">
      <Tooltip content="背景使用 --ud-color-bg-inverse，文字使用 --ud-color-text-on-inverse">
        <Button type="secondary">
          悬停查看背景与文字
        </Button>
      </Tooltip>
      <Tooltip content="圆角 --ud-radius-s，投影 --ud-shadow-down-s4，显隐动效 0.15s">
        <Button type="secondary">
          悬停查看圆角与投影
        </Button>
      </Tooltip>
    </div>
    <p class="tooltip-style__hint">
      气泡样式全部由全局 Token 定义，无需为单个组件覆盖颜色。
    </p>
  </div>
</template>

<style scoped>
.tooltip-style {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.tooltip-style__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
