<script setup lang="ts">
import type { DialogCloseReason } from '@universe-ui/vue'
import { Button, Dialog, Switch } from '@universe-ui/vue'
import { ref } from 'vue'

const REASONS: Record<DialogCloseReason, string> = {
  close: '点击右上角关闭',
  mask: '点击遮罩',
  esc: '按下 ESC',
  cancel: '点击取消按钮',
  ok: '点击主操作',
}

const open = ref(false)
const closable = ref(true)
const maskClosable = ref(true)
const keyboard = ref(true)
const lastReason = ref('—')

function onClose(reason: DialogCloseReason) {
  lastReason.value = REASONS[reason]
}
</script>

<template>
  <div class="dialog-interaction">
    <div class="dialog-interaction__toggles">
      <label class="dialog-interaction__toggle">
        <Switch v-model="closable" />
        <span>显示关闭按钮</span>
      </label>
      <label class="dialog-interaction__toggle">
        <Switch v-model="maskClosable" />
        <span>点击遮罩关闭</span>
      </label>
      <label class="dialog-interaction__toggle">
        <Switch v-model="keyboard" />
        <span>按 ESC 关闭</span>
      </label>
    </div>
    <div class="ud-demo-row">
      <Button
        type="primary"
        @click="open = true"
      >
        打开对话框
      </Button>
      <span class="dialog-interaction__reason">最近关闭方式：{{ lastReason }}</span>
    </div>
    <p class="dialog-interaction__hint">
      关闭后触发 close 事件并标明来源；打开时锁定页面滚动，关闭后焦点回到触发按钮。
    </p>
    <Dialog
      v-model:open="open"
      title="交互说明示例"
      description="尝试通过右上角关闭、取消、遮罩或 ESC 关闭对话框。"
      :closable="closable"
      :mask-closable="maskClosable"
      :keyboard="keyboard"
      cancel-text="取消"
      ok-text="确定"
      @close="onClose"
    >
      <p class="dialog-interaction__text">
        对话框内的按钮与内容保持可操作；切换上方开关可改变允许的关闭方式。
      </p>
    </Dialog>
  </div>
</template>

<style scoped>
.dialog-interaction {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.dialog-interaction__toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.dialog-interaction__toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
  cursor: pointer;
}

.dialog-interaction__reason,
.dialog-interaction__hint,
.dialog-interaction__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.dialog-interaction__hint {
  color: var(--ud-color-text-placeholder);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
