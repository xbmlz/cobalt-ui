<script setup lang="ts">
import type { ImageViewerImage } from '@universe-ui/vue'
import { Button, ImageViewer } from '@universe-ui/vue'
import { ref } from 'vue'

const images: ImageViewerImage[] = [
  { src: '/photos/photo-1.svg', alt: '渐变山峰' },
  { src: '/photos/photo-2.svg', alt: '绿色山谷' },
  { src: '/photos/photo-3.svg', alt: '暖色建筑' },
]

const visible = ref(false)
const index = ref(0)
</script>

<template>
  <div class="viewer-keyboard">
    <div class="ud-demo-row">
      <Button @click="visible = true">
        打开预览
      </Button>
      <span class="viewer-keyboard__meta">
        当前第 {{ index + 1 }} / {{ images.length }} 张
      </span>
    </div>
    <p class="viewer-keyboard__hint">
      打开预览后，使用 <kbd>←</kbd> / <kbd>→</kbd> 切换图片，<kbd>↑</kbd> / <kbd>↓</kbd> 放大或缩小，
      按住 <kbd>Ctrl</kbd>（macOS 为 <kbd>Cmd</kbd>）滚动滚轮也可缩放，按 <kbd>Esc</kbd> 关闭预览。
    </p>
  </div>
  <ImageViewer
    v-model="visible"
    v-model:index="index"
    :images="images"
  />
</template>

<style scoped>
.viewer-keyboard {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.viewer-keyboard__meta {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.viewer-keyboard__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.viewer-keyboard__hint kbd {
  display: inline-block;
  min-width: 18px;
  padding: 0 4px;
  color: var(--ud-color-text);
  font-family: var(--ud-font-family);
  font-size: var(--ud-font-size-caption);
  line-height: 18px;
  text-align: center;
  background: var(--ud-color-bg-2);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-xs);
}
</style>
