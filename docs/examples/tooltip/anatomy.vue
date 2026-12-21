<script setup lang="ts">
import { Button, Tooltip } from '@universe-ui/vue'
</script>

<template>
  <div class="tooltip-anatomy">
    <div class="ud-demo-row">
      <Tooltip content="文本：说明触发区域的含义或状态">
        <Button type="secondary">
          悬停查看提示
        </Button>
      </Tooltip>
    </div>
    <div class="tooltip-anatomy__legend">
      <span
        class="tooltip-anatomy__swatch"
        aria-hidden="true"
      />
      <span class="tooltip-anatomy__item">容器背景 --ud-color-bg-inverse</span>
      <span
        class="tooltip-anatomy__shadow"
        aria-hidden="true"
      />
      <span class="tooltip-anatomy__item">投影 --ud-shadow-down-s4</span>
      <span class="tooltip-anatomy__item">触发区域：按钮或图标</span>
    </div>
  </div>
</template>

<style scoped>
.tooltip-anatomy {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 16px;
}

.tooltip-anatomy__legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.tooltip-anatomy__swatch,
.tooltip-anatomy__shadow {
  display: inline-block;
  width: 20px;
  height: 20px;
  border-radius: var(--ud-radius-xs);
}

.tooltip-anatomy__swatch {
  background: var(--ud-color-bg-inverse);
}

.tooltip-anatomy__shadow {
  background: var(--ud-color-bg-surface);
  box-shadow: var(--ud-shadow-down-s4);
}

.tooltip-anatomy__item {
  margin-right: 12px;
}
</style>
