<script setup lang="ts">
import { Spin } from '@universe-ui/vue'
</script>

<template>
  <div class="spin-anatomy">
    <div class="spin-anatomy__panel">
      <span class="spin-anatomy__title">加载动效（必选）</span>
      <div class="spin-anatomy__stage">
        <Spin label="正在加载" />
      </div>
      <span class="spin-anatomy__desc">旋转指示器，未提供描述时由 label 提供无障碍名称。</span>
    </div>
    <div class="spin-anatomy__panel">
      <span class="spin-anatomy__title">描述（可选）</span>
      <div class="spin-anatomy__stage">
        <Spin tip="正在重新连接…" />
      </div>
      <span class="spin-anatomy__desc">复杂场景下补充说明当前状态，文案显示在指示器下方。</span>
    </div>
  </div>
</template>

<style scoped>
.spin-anatomy {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.spin-anatomy__panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.spin-anatomy__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.spin-anatomy__stage {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 96px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.spin-anatomy__desc {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
