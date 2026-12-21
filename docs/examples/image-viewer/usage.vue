<script setup lang="ts">
import type { ImageViewerImage } from '@universe-ui/vue'
import { ImageViewer } from '@universe-ui/vue'
import { ref } from 'vue'

const images: ImageViewerImage[] = [
  { src: '/photos/photo-1.svg', alt: '渐变山峰' },
  { src: '/photos/photo-2.svg', alt: '绿色山谷' },
]

const visible = ref(false)
</script>

<template>
  <div class="viewer-usage">
    <button
      type="button"
      class="viewer-usage__thumb"
      @click="visible = true"
    >
      <img
        :src="images[0].src"
        :alt="images[0].alt"
        class="viewer-usage__image"
      >
      <span class="viewer-usage__hint">点击预览</span>
    </button>
    <p class="viewer-usage__text">
      点击缩略图打开预览，按原始内容完整展示图片。
    </p>
  </div>
  <ImageViewer
    v-model="visible"
    :images="images"
  />
</template>

<style scoped>
.viewer-usage {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.viewer-usage__thumb {
  position: relative;
  width: 200px;
  height: 140px;
  padding: 0;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--ud-color-bg-2);
  border: 0;
  border-radius: var(--ud-radius-m);
}

.viewer-usage__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.viewer-usage__hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ud-color-white);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
  background: var(--ud-color-mask);
  opacity: 0;
  transition: opacity 0.15s ease;
}

.viewer-usage__thumb:hover .viewer-usage__hint {
  opacity: 1;
}

.viewer-usage__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
