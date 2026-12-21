<script setup lang="ts">
import type { UploadFile, UploadHandlers } from '@universe-ui/vue'
import { Upload } from '@universe-ui/vue'
import { ref } from 'vue'

const files = ref<UploadFile[]>([
  { uid: 'done', name: '产品规范.pdf', size: 2_400_000, status: 'success', percent: 100 },
  {
    uid: 'fail',
    name: '演示视频.mp4',
    size: 8_400_000,
    status: 'error',
    percent: 0,
    error: 'Upload failed (500)',
  },
])
const pictures = ref<UploadFile[]>([])

function simulateUpload(_file: File, handlers: UploadHandlers) {
  let percent = 0
  const tick = () => {
    percent += 20
    handlers.onProgress(percent)
    if (percent < 100)
      window.setTimeout(tick, 120)
    else
      handlers.onSuccess()
  }
  window.setTimeout(tick, 120)
}
</script>

<template>
  <div class="upload-scope">
    <div class="upload-scope__item">
      <span class="upload-scope__label">拖拽上传 · 格式 / 大小 / 数量校验 · 自定义上传进度</span>
      <Upload
        v-model="files"
        :max-count="4"
        :max-size="20 * 1024 * 1024"
        accept=".pdf,.doc,.docx,.mp4,.zip"
        tip="支持 PDF / Word / 压缩包 / 视频，单个不超过 20 MB"
        show-file-icon
        actions-on-hover
        :custom-request="simulateUpload"
        empty-text="还没有附件"
      />
    </div>
    <div class="upload-scope__item">
      <span class="upload-scope__label">图片墙 · 内置预览</span>
      <Upload
        v-model="pictures"
        :drag="false"
        list-type="picture"
        accept="image/*"
        :max-count="4"
        previewable
        button-text="上传图片"
        tip="支持 JPG / PNG，最多 4 张，点击图片可预览"
      />
    </div>
    <p class="upload-scope__hint">
      已实现选择 / 拖拽上传、图片墙、上传前校验、XHR 与自定义上传、进度、失败重试、删除与内置图片预览。
    </p>
  </div>
</template>

<style scoped>
.upload-scope {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 20px;
}

.upload-scope__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.upload-scope__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.upload-scope__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
