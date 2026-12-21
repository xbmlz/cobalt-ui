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

function open(target: number) {
  index.value = target
  visible.value = true
}
</script>

<template>
  <div class="viewer-anatomy">
    <div class="viewer-anatomy__thumbs">
      <button
        v-for="(image, i) in images"
        :key="image.src"
        type="button"
        class="viewer-anatomy__thumb"
        @click="open(i)"
      >
        <img
          :src="image.src"
          :alt="image.alt"
          class="viewer-anatomy__image"
        >
      </button>
    </div>
    <p class="viewer-anatomy__hint">
      缩略图 · 预览窗口 · 预览图片 · 基础操作（翻页、缩放、1:1 / 适配、翻转、下载）· 自定义操作 · 关闭按钮
    </p>
  </div>
  <ImageViewer
    v-model="visible"
    v-model:index="index"
    :images="images"
  >
    <template #actions>
      <Button
        type="text"
        size="sm"
        @click="visible = false"
      >
        使用此图
      </Button>
    </template>
  </ImageViewer>
</template>

<style scoped>
.viewer-anatomy {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.viewer-anatomy__thumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.viewer-anatomy__thumb {
  width: 100px;
  height: 75px;
  padding: 0;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--ud-color-bg-2);
  border: 0;
  border-radius: var(--ud-radius-s);
}

.viewer-anatomy__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.viewer-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
