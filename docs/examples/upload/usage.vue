<script setup lang="ts">
import type { UploadFile } from '@universe-ui/vue'
import { Upload } from '@universe-ui/vue'
import { ref } from 'vue'

const files = ref<UploadFile[]>([
  { uid: 'a', name: '需求说明.pdf', size: 1_200_000, status: 'success', percent: 100 },
  { uid: 'b', name: '接口文档.docx', size: 680_000, status: 'success', percent: 100 },
  { uid: 'c', name: '验收清单.pdf', size: 520_000, status: 'success', percent: 100 },
])
const lastPreview = ref('')
</script>

<template>
  <div class="upload-usage">
    <Upload
      v-model="files"
      :drag="false"
      accept=".pdf,.doc,.docx"
      :max-count="3"
      :max-size="5 * 1024 * 1024"
      button-text="选择附件"
      tip="支持 PDF / Word，单个文件不超过 5 MB，最多 3 个"
      show-file-icon
      @preview="lastPreview = $event.name"
    />
    <p class="upload-usage__hint">
      已达到 3 个上限，上传按钮已禁用；删除任一附件后恢复可用。{{ lastPreview ? `最近预览：${lastPreview}` : '点击附件行可预览。' }}
    </p>
  </div>
</template>

<style scoped>
.upload-usage {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.upload-usage__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
