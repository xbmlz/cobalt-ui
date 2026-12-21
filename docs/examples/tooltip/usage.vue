<script setup lang="ts">
import { Button, Tooltip } from '@universe-ui/vue'
</script>

<template>
  <div class="tooltip-usage">
    <div class="ud-demo-row">
      <Tooltip content="导出当前筛选结果为 CSV">
        <Button type="secondary">
          导出
        </Button>
      </Tooltip>
      <Tooltip content="刷新列表数据">
        <Button type="text">
          刷新
        </Button>
      </Tooltip>
    </div>
    <p class="tooltip-usage__hint">
      悬停在按钮上 100ms 后出现提示，移出后消失；提示文案简短说明元素含义。
    </p>
  </div>
</template>

<style scoped>
.tooltip-usage {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.tooltip-usage__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
