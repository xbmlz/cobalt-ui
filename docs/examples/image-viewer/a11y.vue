<script setup lang="ts">
import type { ImageViewerImage } from '@universe-ui/vue'
import { Button, ImageViewer } from '@universe-ui/vue'
import { ref } from 'vue'

const images: ImageViewerImage[] = [
  { src: '/photos/photo-1.svg', alt: '清晨薄雾中的渐变山峰' },
  { src: '/photos/photo-2.svg', alt: '阳光下的绿色山谷' },
]

const visible = ref(false)
</script>

<template>
  <div class="viewer-a11y">
    <div class="ud-demo-row">
      <Button
        aria-label="打开图片预览"
        @click="visible = true"
      >
        打开预览
      </Button>
    </div>
    <p class="viewer-a11y__hint">
      浮层使用 role="dialog" 与 aria-modal="true"，通过 label 自定义无障碍名称；工具栏按钮均有 aria-label，
      始终提供关闭按钮，图片使用 alt 替代文本。
    </p>
  </div>
  <ImageViewer
    v-model="visible"
    :images="images"
    label="项目图片预览"
  />
</template>

<style scoped>
.viewer-a11y {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.viewer-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
