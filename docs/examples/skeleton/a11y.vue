<script setup lang="ts">
import { Button, Skeleton } from '@universe-ui/vue'
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <div class="skeleton-a11y">
    <div class="ud-demo-row">
      <Button
        size="sm"
        type="secondary"
        @click="loading = !loading"
      >
        {{ loading ? '显示加载完成' : '重新加载' }}
      </Button>
    </div>
    <div class="skeleton-a11y__card">
      <span
        class="skeleton-a11y__status"
        role="status"
        aria-live="polite"
      >
        {{ loading ? '内容正在加载' : '内容加载完成' }}
      </span>
      <template v-if="loading">
        <Skeleton
          variant="image"
          :width="120"
          :height="80"
        />
        <div class="skeleton-a11y__body">
          <Skeleton
            width="50%"
            :height="14"
          />
          <Skeleton :rows="2" />
        </div>
      </template>
      <div
        v-else
        class="skeleton-a11y__ready"
      >
        <span class="skeleton-a11y__title">加载完成的内容</span>
        <span class="skeleton-a11y__text">骨架元素设置了 aria-hidden="true"，读屏器不会朗读占位图形。</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-a11y {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.skeleton-a11y__card {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.skeleton-a11y__status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.skeleton-a11y__body,
.skeleton-a11y__ready {
  display: flex;
  flex: 1;
  min-width: 160px;
  flex-direction: column;
  gap: 8px;
}

.skeleton-a11y__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.skeleton-a11y__text {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
