<script setup lang="ts">
import type { UploadFile } from '@universe-ui/vue'
import { Upload } from '@universe-ui/vue'
import { ref } from 'vue'

const files = ref<UploadFile[]>([
  { uid: 'spec', name: '产品规范.pdf', size: 2_400_000, status: 'success', percent: 100 },
  { uid: 'cover', name: '发布会主视觉.png', size: 1_200_000, status: 'uploading', percent: 62 },
  {
    uid: 'demo',
    name: '演示视频.mp4',
    size: 8_400_000,
    status: 'error',
    percent: 0,
    error: 'Upload failed (500)',
  },
])

const smallFiles = ref<UploadFile[]>([
  { uid: 'notes', name: '会议纪要.docx', size: 86_000, status: 'success', percent: 100 },
])

const emptyFiles = ref<UploadFile[]>([])
const lastPreview = ref('')

function onPreview(file: UploadFile) {
  lastPreview.value = file.name
}
</script>

<template>
  <div class="upload-list">
    <div class="upload-list__item">
      <p class="upload-list__label">
        md · 60px 行高，展示文件类型图标，操作按钮悬停显示
      </p>
      <Upload
        v-model="files"
        :drag="false"
        :max-count="4"
        button-text="选择附件"
        show-file-icon
        actions-on-hover
        @preview="onPreview"
      />
      <p class="upload-list__hint">
        点击附件行触发预览{{ lastPreview ? `：${lastPreview}` : '' }}。
      </p>
    </div>
    <div class="upload-list__item">
      <p class="upload-list__label">
        sm · 40px 行高，通过 file-icon 插槽替换图标
      </p>
      <Upload
        v-model="smallFiles"
        :drag="false"
        size="sm"
        :max-count="3"
        button-text="选择附件"
        show-file-icon
        actions-on-hover
      >
        <template #file-icon="{ file }">
          <span class="upload-list__ext">{{ file.name.split('.').pop()?.toUpperCase() }}</span>
        </template>
      </Upload>
    </div>
    <div class="upload-list__item">
      <p class="upload-list__label">
        空态 · 没有附件时展示 empty-text
      </p>
      <Upload
        v-model="emptyFiles"
        :drag="false"
        size="sm"
        button-text="选择附件"
        empty-text="还没有附件"
      />
    </div>
  </div>
</template>

<style scoped>
.upload-list {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 24px;
}

.upload-list__label {
  margin: 0 0 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.upload-list__hint {
  margin: 8px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.upload-list__ext {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: var(--ud-radius-xs);
  background: var(--ud-color-brand-subtle);
  color: var(--ud-color-brand-text);
  font-size: 10px;
  font-weight: var(--ud-font-weight-medium);
  line-height: 1;
}
</style>
