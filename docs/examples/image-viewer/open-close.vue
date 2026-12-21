<script setup lang="ts">
import type { ImageViewerImage } from '@universe-ui/vue'
import { Button, ImageViewer } from '@universe-ui/vue'
import { computed, ref } from 'vue'

const images: ImageViewerImage[] = [
  { src: '/photos/photo-1.svg', alt: '渐变山峰' },
  { src: '/photos/photo-2.svg', alt: '绿色山谷' },
]

const visible = ref(false)
const index = ref(0)
const mode = ref<'overlay' | 'dialog'>('overlay')

const status = computed(() => visible.value
  ? `预览已打开（${mode.value === 'overlay'
    ? '全屏浮层'
    : '窗口模式'}），第 ${index.value + 1} 张`
  : '预览已关闭')

function open(nextMode: 'overlay' | 'dialog', target = 0) {
  mode.value = nextMode
  index.value = target
  visible.value = true
}
</script>

<template>
  <div class="viewer-open-close">
    <div class="viewer-open-close__thumbs">
      <button
        v-for="(image, i) in images"
        :key="image.src"
        type="button"
        class="viewer-open-close__thumb"
        :aria-label="`打开预览：${image.alt}`"
        @click="open('overlay', i)"
      >
        <img
          :src="image.src"
          :alt="image.alt"
          class="viewer-open-close__image"
        >
      </button>
    </div>
    <div class="ud-demo-row">
      <Button @click="open('overlay')">
        全屏浮层打开
      </Button>
      <Button
        type="secondary"
        @click="open('dialog')"
      >
        窗口模式打开
      </Button>
    </div>
    <p class="viewer-open-close__status">
      {{ status }}。点击遮挡区域或关闭按钮，或按 Esc 退出；打开期间页面滚动会被锁定。
    </p>
  </div>
  <ImageViewer
    v-model="visible"
    v-model:index="index"
    :images="images"
    :mode="mode"
  />
</template>

<style scoped>
.viewer-open-close {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.viewer-open-close__thumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.viewer-open-close__thumb {
  width: 120px;
  height: 84px;
  padding: 0;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--ud-color-bg-2);
  border: 0;
  border-radius: var(--ud-radius-m);
}

.viewer-open-close__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.viewer-open-close__status {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
