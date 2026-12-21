<script setup lang="ts">
import { Button, Placeholder } from '@universe-ui/vue'
</script>

<template>
  <div class="placeholder-a11y">
    <div class="placeholder-a11y__card">
      <Placeholder :size="48" />
      <p class="placeholder-a11y__text">
        暂无封面
      </p>
    </div>
    <div class="placeholder-a11y__card">
      <Placeholder
        type="failure"
        :size="48"
      />
      <p class="placeholder-a11y__text">
        图片加载失败，请检查网络后重试
      </p>
      <Button size="sm">
        重新加载
      </Button>
    </div>
  </div>
</template>

<style scoped>
.placeholder-a11y {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.placeholder-a11y__card {
  display: flex;
  width: 180px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-sizing: border-box;
  padding: 20px 16px;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
  text-align: center;
}

.placeholder-a11y__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
