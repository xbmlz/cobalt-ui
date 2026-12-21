<script setup lang="ts">
import { Empty } from '@universe-ui/vue'
</script>

<template>
  <div class="empty-a11y">
    <div class="empty-a11y__panel">
      <span class="empty-a11y__caption">默认占位插画：装饰性图形，设置 aria-hidden</span>
      <Empty
        image-size="sm"
        title="暂无权限"
        description="请联系管理员开通查看权限。"
      />
    </div>
    <div class="empty-a11y__panel">
      <span class="empty-a11y__caption">信息性插画：通过 image 插槽提供带替代文本的图片</span>
      <Empty
        image-size="sm"
        title="暂无权限"
        description="请联系管理员开通查看权限。"
      >
        <template #image>
          <svg
            class="empty-a11y__art"
            viewBox="0 0 120 120"
            role="img"
            aria-label="上锁的文件夹插画"
          >
            <circle
              cx="60"
              cy="60"
              r="44"
              class="empty-a11y__backdrop"
            />
            <rect
              x="38"
              y="52"
              width="44"
              height="32"
              rx="6"
              class="empty-a11y__lock"
            />
            <path
              d="M48 52v-8a12 12 0 0 1 24 0v8"
              class="empty-a11y__shackle"
            />
          </svg>
        </template>
      </Empty>
    </div>
  </div>
</template>

<style scoped>
.empty-a11y {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  width: 100%;
}

.empty-a11y__panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 20px;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.empty-a11y__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
  text-align: center;
}

.empty-a11y__art {
  display: block;
  width: 100%;
  height: 100%;
}

.empty-a11y__backdrop {
  fill: var(--ud-color-brand-subtle);
}

.empty-a11y__lock {
  fill: var(--ud-color-bg-surface);
  stroke: var(--ud-color-brand);
  stroke-width: 3;
}

.empty-a11y__shackle {
  fill: none;
  stroke: var(--ud-color-brand);
  stroke-width: 3;
  stroke-linecap: round;
}
</style>
