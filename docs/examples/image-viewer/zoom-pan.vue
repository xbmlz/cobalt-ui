<script setup lang="ts">
import type { ImageViewerImage } from '@universe-ui/vue'
import { Button, ImageViewer } from '@universe-ui/vue'
import { ref } from 'vue'

const images: ImageViewerImage[] = [
  { src: '/photos/photo-1.svg', alt: '渐变山峰' },
  { src: '/photos/photo-2.svg', alt: '绿色山谷' },
]

const visible = ref(false)
const index = ref(0)

function open(target: number) {
  index.value = target
  visible.value = true
}
</script>

<template>
  <div class="viewer-zoom-pan">
    <div class="ud-demo-row">
      <Button @click="open(0)">
        打开大图
      </Button>
      <Button
        type="secondary"
        @click="open(1)"
      >
        从第二张打开
      </Button>
    </div>
    <ul class="viewer-zoom-pan__tips">
      <li>打开时图片自动适配展示区域，且不会放大超过 1:1。</li>
      <li>点击工具栏的 1:1 可查看原始尺寸；继续放大超出窗口后可按住拖拽查看。</li>
      <li>切换到另一张图片时，缩放、旋转与拖拽位移都会重置。</li>
    </ul>
  </div>
  <ImageViewer
    v-model="visible"
    v-model:index="index"
    :images="images"
  />
</template>

<style scoped>
.viewer-zoom-pan {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.viewer-zoom-pan__tips {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding-left: 18px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
