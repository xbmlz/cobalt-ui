<script setup lang="ts">
import { Button, toast } from '@universe-ui/vue'

function notifyInfo() {
  toast.info('网络连接正常。')
}

function notifyError() {
  toast.show({
    type: 'error',
    content: '保存失败，请检查网络后重试。',
    closable: true,
  })
}
</script>

<template>
  <div class="toast-a11y">
    <div class="ud-demo-row">
      <Button @click="notifyInfo">
        status 提示
      </Button>
      <Button
        type="danger"
        @click="notifyError"
      >
        alert 错误
      </Button>
    </div>
    <p class="toast-a11y__hint">
      普通、成功、警告与加载中提示使用 role="status"；error 使用 role="alert"，会被读屏及时播报。关闭按钮可通过 Tab 聚焦，并按 Enter / Space 触发。
    </p>
  </div>
</template>

<style scoped>
.toast-a11y {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.toast-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
