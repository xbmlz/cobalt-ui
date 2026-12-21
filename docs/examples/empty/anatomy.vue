<script setup lang="ts">
import { Button, Empty } from '@universe-ui/vue'
</script>

<template>
  <div class="empty-anatomy">
    <Empty
      title="还没有数据"
      description="插画、标题、描述与操作按钮共同说明当前状态，并引导下一步。"
    >
      <template #image>
        <svg
          class="empty-anatomy__art"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="44"
            class="empty-anatomy__backdrop"
          />
          <rect
            x="34"
            y="40"
            width="52"
            height="40"
            rx="6"
            class="empty-anatomy__box"
          />
          <path
            d="M34 56h16l4 7h12l4-7h16"
            class="empty-anatomy__line"
          />
        </svg>
      </template>
      <template #actions>
        <Button type="secondary">
          查看示例
        </Button>
        <Button type="primary">
          新建项目
        </Button>
      </template>
    </Empty>
    <p class="empty-anatomy__hint">
      组成要素：插画（必选）· 标题（可选）· 描述 · 操作按钮（可选）
    </p>
  </div>
</template>

<style scoped>
.empty-anatomy {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 24px;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.empty-anatomy__art {
  display: block;
  width: 100%;
  height: 100%;
}

.empty-anatomy__backdrop {
  fill: var(--ud-color-brand-subtle);
}

.empty-anatomy__box {
  fill: var(--ud-color-bg-surface);
  stroke: var(--ud-color-brand);
  stroke-width: 3;
}

.empty-anatomy__line {
  fill: none;
  stroke: var(--ud-color-brand);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.empty-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
