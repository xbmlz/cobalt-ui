<script setup lang="ts">
import { Avatar, Skeleton } from '@universe-ui/vue'
</script>

<template>
  <div class="skeleton-usage">
    <div class="skeleton-usage__panel">
      <span class="skeleton-usage__title">初始加载</span>
      <div class="skeleton-usage__card">
        <Skeleton
          variant="circle"
          :width="40"
        />
        <div class="skeleton-usage__body">
          <Skeleton
            width="40%"
            :height="14"
          />
          <Skeleton :rows="2" />
        </div>
      </div>
    </div>
    <div class="skeleton-usage__panel">
      <span class="skeleton-usage__title">加载完成</span>
      <div class="skeleton-usage__card">
        <Avatar
          name="林七七"
          :size="40"
        />
        <div class="skeleton-usage__body">
          <span class="skeleton-usage__name">林七七</span>
          <span class="skeleton-usage__text">头像与文本占位的尺寸、形状和位置，与加载后的真实内容保持一致。</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-usage {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.skeleton-usage__panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skeleton-usage__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.skeleton-usage__card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.skeleton-usage__body {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.skeleton-usage__name {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.skeleton-usage__text {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
