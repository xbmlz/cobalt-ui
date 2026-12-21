<script setup lang="ts">
import { Progress } from '@universe-ui/vue'
</script>

<template>
  <div class="progress-types">
    <div class="progress-types__card">
      <span class="progress-types__label">线性进度条 · 文件上传</span>
      <Progress :percent="48" />
    </div>
    <div class="progress-types__card progress-types__card--compact">
      <span class="progress-types__label">圆形进度条 · 消息发送</span>
      <div class="progress-types__inline">
        <Progress
          variant="circle"
          :percent="72"
        />
        <span class="progress-types__desc">正在发送附件</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.progress-types {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
}

.progress-types__card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  padding: 16px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.progress-types__label {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.progress-types__inline {
  display: flex;
  align-items: center;
  gap: 8px;
}

.progress-types__desc {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
