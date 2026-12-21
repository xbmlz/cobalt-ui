<script setup lang="ts">
import type { DrawerCloseReason } from '@universe-ui/vue'
import { Button, Drawer } from '@universe-ui/vue'
import { ref } from 'vue'

const REASONS: Record<DrawerCloseReason, string> = {
  close: '点击关闭按钮',
  mask: '点击遮罩',
  esc: '按下 ESC',
  cancel: '点击取消按钮',
  ok: '点击主操作',
}

const open = ref(false)
const lastReason = ref('—')

function onClose(reason: DrawerCloseReason) {
  lastReason.value = REASONS[reason]
}
</script>

<template>
  <div class="drawer-interaction">
    <div class="ud-demo-row">
      <Button
        type="primary"
        @click="open = true"
      >
        打开覆盖型抽屉
      </Button>
      <span class="drawer-interaction__reason">最近关闭方式：{{ lastReason }}</span>
    </div>
    <p class="drawer-interaction__hint">
      覆盖型抽屉从右侧滑入并带遮罩；点击遮罩、关闭按钮、ESC 或操作按钮均可关闭，
      close 事件的 reason 会标明来源。打开时锁定页面滚动，关闭后焦点回到触发按钮。
    </p>
    <Drawer
      v-model:open="open"
      title="交互说明示例"
      description="尝试不同的关闭方式，观察 close 事件来源。"
      cancel-text="取消"
      ok-text="保存"
      @close="onClose"
    >
      <p class="drawer-interaction__text">
        抽屉内容区可独立滚动；固定操作区与标题区不随内容滚动。
      </p>
    </Drawer>
  </div>
</template>

<style scoped>
.drawer-interaction {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.drawer-interaction__reason,
.drawer-interaction__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.drawer-interaction__hint {
  margin: 0;
  color: var(--ud-color-text-placeholder);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
