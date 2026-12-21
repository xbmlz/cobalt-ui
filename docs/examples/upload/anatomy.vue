<script setup lang="ts">
import type { UploadFile } from '@universe-ui/vue'
import { Upload } from '@universe-ui/vue'
import { ref } from 'vue'

const files = ref<UploadFile[]>([
  { uid: 'guide', name: '接入指南.pdf', size: 2_400_000, status: 'success', percent: 100 },
  { uid: 'archive', name: '设计资源.zip', size: 18_600_000, status: 'uploading', percent: 48 },
  {
    uid: 'broken',
    name: '演示视频.mp4',
    size: 8_400_000,
    status: 'error',
    percent: 0,
    error: 'Upload failed (500)',
  },
])
</script>

<template>
  <div class="upload-anatomy">
    <Upload
      v-model="files"
      :max-count="5"
      :max-size="20 * 1024 * 1024"
      tip="拖拽或点击上传，单个文件不超过 20 MB"
      show-file-icon
    />
    <p class="upload-anatomy__hint">
      虚线区域为上传触发区，tip 说明限制；附件列表展示名称、大小、进度与错误，行内提供重试和删除操作。
    </p>
  </div>
</template>

<style scoped>
.upload-anatomy {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.upload-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
