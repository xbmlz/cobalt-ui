<script setup lang="ts">
import { Progress } from '@universe-ui/vue'
</script>

<template>
  <div
    class="ud-demo-col"
    style="width: 100%"
  >
    <div class="progress-a11y__item">
      <span class="progress-a11y__label">文件上传进度（可确定）</span>
      <Progress
        :percent="48"
        label="文件上传进度"
      />
    </div>
    <div class="progress-a11y__item">
      <span class="progress-a11y__label">正在准备上传（不确定，不提供 aria-valuenow）</span>
      <Progress
        indeterminate
        :show-info="false"
        label="正在准备上传"
      />
    </div>
    <p class="progress-a11y__hint">
      组件提供 role="progressbar"、aria-valuenow 与 aria-valuetext，label 用于设置 aria-label。
    </p>
  </div>
</template>

<style scoped>
.progress-a11y__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-a11y__label,
.progress-a11y__hint {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.progress-a11y__hint {
  margin: 0;
}
</style>
