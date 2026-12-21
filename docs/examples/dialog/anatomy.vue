<script setup lang="ts">
import { Button, Dialog } from '@universe-ui/vue'
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <div class="dialog-anatomy">
    <div class="ud-demo-row">
      <Button
        type="primary"
        @click="open = true"
      >
        查看对话框组成
      </Button>
    </div>
    <p class="dialog-anatomy__hint">
      打开后可看到：1. 标题区（标题、描述、关闭按钮与状态图标）；2. 内容区；3. 操作区（取消 + 一个主操作）；4. 遮罩层。
    </p>
    <Dialog
      v-model:open="open"
      size="md"
      type="info"
      title="发布新版本"
      description="确认后，所有成员都将看到本次更新。"
      cancel-text="取消"
      ok-text="发布"
    >
      <div class="dialog-anatomy__content">
        <p>内容区可承载文本、表单、列表等任意内容；内容里的卡片不加投影。</p>
        <p>操作区只保留一个主操作，按钮文案承接上下文。</p>
      </div>
    </Dialog>
  </div>
</template>

<style scoped>
.dialog-anatomy {
  width: 100%;
}

.dialog-anatomy__hint {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.dialog-anatomy__content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.dialog-anatomy__content p {
  margin: 0;
}
</style>
