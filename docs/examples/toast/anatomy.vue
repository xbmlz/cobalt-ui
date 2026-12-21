<script setup lang="ts">
import { Button, toast } from '@universe-ui/vue'

function showFull() {
  toast.show({
    type: 'success',
    content: '已保存更改，可继续编辑。',
    closable: true,
    actions: [
      { text: '查看', onClick: () => toast.info('正在打开详情…') },
      { text: '撤销', onClick: () => toast.info('已撤销上一次更改。') },
    ],
  })
}

function showLoading() {
  toast.loading('正在同步数据…', { duration: 3000 })
}
</script>

<template>
  <div class="toast-anatomy">
    <div class="ud-demo-row">
      <Button
        type="primary"
        @click="showFull"
      >
        图标 + 文本 + 关闭 + 文字按钮
      </Button>
      <Button
        type="secondary"
        @click="showLoading"
      >
        加载中图标
      </Button>
    </div>
    <p class="toast-anatomy__hint">
      图标按类型显示，加载中为旋转指示器；文本可包含简短说明；需要手动关闭时显示关闭按钮；文字按钮建议不超过 2 个。
    </p>
  </div>
</template>

<style scoped>
.toast-anatomy {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.toast-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
