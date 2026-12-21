<script setup lang="ts">
import type { UploadFile } from '@universe-ui/vue'
import { Upload } from '@universe-ui/vue'
import { ref } from 'vue'

const files = ref<UploadFile[]>([
  { uid: 'ok', name: '报告.pdf', size: 1_500_000, status: 'success', percent: 100 },
  { uid: 'fail', name: '合同.pdf', size: 900_000, status: 'error', percent: 0, error: 'Upload failed (500)' },
])
const lastPreview = ref('')
</script>

<template>
  <div class="upload-a11y">
    <Upload
      v-model="files"
      accept=".pdf"
      :max-count="3"
      :max-size="5 * 1024 * 1024"
      tip="仅支持 PDF，最多 3 个"
      show-file-icon
      @preview="lastPreview = $event.name"
    />
    <p class="upload-a11y__hint">
      按 Tab 聚焦虚线拖拽区，按 Enter / Space 打开文件选择；附件行可聚焦，按 Enter 触发预览；重试与删除是独立按钮。隐藏 input 保留 accept 与 multiple 约束。{{ lastPreview ? `最近预览：${lastPreview}` : '' }}
    </p>
  </div>
</template>

<style scoped>
.upload-a11y {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.upload-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
