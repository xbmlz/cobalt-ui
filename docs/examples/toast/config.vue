<script setup lang="ts">
import type { ToastHandle } from '@universe-ui/vue'
import { Button, toast } from '@universe-ui/vue'
import { onBeforeUnmount, ref } from 'vue'

const top = ref(32)
const max = ref(2)
const handles: ToastHandle[] = []

function setTop(value: number) {
  top.value = value
  toast.config({ top: value })
  handles.push(toast.info(`Toast 距顶部 ${value}px`))
}

function setMax(value: number) {
  max.value = value
  toast.config({ max: value })
  handles.push(toast.info(`最多同时显示 ${value} 条`))
}

function showBurst() {
  handles.push(
    toast.info('配置示例：第一条'),
    toast.success('配置示例：第二条'),
    toast.warning('配置示例：第三条'),
  )
}

onBeforeUnmount(() => {
  toast.config({ top: 32, max: 2 })
  handles.forEach(handle => handle.close())
  handles.length = 0
})
</script>

<template>
  <div class="toast-config">
    <div class="toast-config__group">
      <span class="toast-config__label">距顶部</span>
      <div class="ud-demo-row">
        <Button
          :type="top === 32 ? 'primary' : 'secondary'"
          @click="setTop(32)"
        >
          32px
        </Button>
        <Button
          :type="top === 72 ? 'primary' : 'secondary'"
          @click="setTop(72)"
        >
          72px（桌面推荐）
        </Button>
      </div>
    </div>
    <div class="toast-config__group">
      <span class="toast-config__label">最多显示</span>
      <div class="ud-demo-row">
        <Button
          :type="max === 2 ? 'primary' : 'secondary'"
          @click="setMax(2)"
        >
          2 条
        </Button>
        <Button
          :type="max === 3 ? 'primary' : 'secondary'"
          @click="setMax(3)"
        >
          3 条
        </Button>
      </div>
    </div>
    <div class="ud-demo-row">
      <Button
        type="secondary"
        @click="showBurst"
      >
        连续触发三条
      </Button>
    </div>
    <p class="toast-config__hint">
      通过 toast.config() 调整 top 与 max；离开示例后会恢复默认值。在 Dialog 内触发的 Toast 仍在页面顶部显示。
    </p>
  </div>
</template>

<style scoped>
.toast-config {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 16px;
}

.toast-config__group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.toast-config__label {
  flex: none;
  width: 64px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
}

.toast-config__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
