<script setup lang="ts">
import { Empty } from '@universe-ui/vue'
</script>

<template>
  <div class="empty-image">
    <div class="empty-image__item">
      <span class="empty-image__caption">通过 image 插槽传入自定义插画</span>
      <Empty
        title="还没有项目"
        description="从模板创建或新建空白项目，开始你的第一个工作区。"
      >
        <template #image>
          <svg
            class="empty-image__art"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="42"
              class="empty-image__backdrop"
            />
            <path
              d="M34 46a6 6 0 0 1 6-6h16l6 8h18a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6Z"
              class="empty-image__folder"
            />
            <path
              d="M34 56h52"
              class="empty-image__line"
            />
            <path
              d="M60 66v16M52 74h16"
              class="empty-image__plus"
            />
          </svg>
        </template>
      </Empty>
    </div>
    <div class="empty-image__item">
      <span class="empty-image__caption">未传入插画时使用同尺寸描边占位（sm 60px）</span>
      <Empty
        image-size="sm"
        title="暂无附件"
        description="拖拽文件到此处上传。"
      />
    </div>
  </div>
</template>

<style scoped>
.empty-image {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  width: 100%;
}

.empty-image__item {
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

.empty-image__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
  text-align: center;
}

.empty-image__art {
  display: block;
  width: 100%;
  height: 100%;
}

.empty-image__backdrop {
  fill: var(--ud-color-brand-subtle);
}

.empty-image__folder {
  fill: var(--ud-color-bg-surface);
  stroke: var(--ud-color-brand);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.empty-image__line {
  fill: none;
  stroke: var(--ud-color-brand);
  stroke-width: 3;
  stroke-linecap: round;
}

.empty-image__plus {
  fill: none;
  stroke: var(--ud-color-brand);
  stroke-width: 3;
  stroke-linecap: round;
}
</style>
