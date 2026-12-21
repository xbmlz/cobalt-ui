<script setup lang="ts">
import { Search } from '@icon-park/vue-next'
import { Button } from '@universe-ui/vue'
</script>

<template>
  <div class="button-a11y-demo">
    <div class="ud-demo-row">
      <Button type="primary">
        提交表单
      </Button>
      <Button
        type="secondary"
        icon-only
        :icon="Search"
        aria-label="搜索"
      />
      <Button
        type="secondary"
        disabled
      >
        不可用操作
      </Button>
    </div>
    <p class="button-a11y-demo__hint">
      按 Tab 可聚焦按钮，按 Enter 或 Space 触发；仅图标按钮需提供 aria-label。
    </p>
  </div>
</template>

<style scoped>
.button-a11y-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.button-a11y-demo__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}
</style>
