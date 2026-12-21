<script setup lang="ts">
import type { ToastHandle } from '@universe-ui/vue'
import { Button, toast } from '@universe-ui/vue'
import { onBeforeUnmount } from 'vue'

const handles: ToastHandle[] = []

function showThree() {
  handles.push(
    toast.info('第一条提示：设置已更新。'),
    toast.success('第二条提示：成员已加入。'),
    toast.warning('第三条提示：最早的一条会被挤掉。'),
  )
}

function repeat() {
  handles.push(toast.info('同一条消息重复触发会合并并重置计时。'))
}

onBeforeUnmount(() => {
  handles.forEach(handle => handle.close())
  handles.length = 0
})
</script>

<template>
  <div class="toast-multiple">
    <div class="ud-demo-row">
      <Button @click="showThree">
        连续显示三条
      </Button>
      <Button @click="repeat">
        重复触发同一条
      </Button>
    </div>
    <p class="toast-multiple__hint">
      默认最多同时显示 2 条（config.max），最新的一条在下方；类型与内容相同的 Toast 会合并为一条并重置计时。
    </p>
  </div>
</template>

<style scoped>
.toast-multiple {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.toast-multiple__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
