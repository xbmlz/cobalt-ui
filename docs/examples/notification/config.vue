<script setup lang="ts">
import type { NotificationHandle } from '@universe-ui/vue'
import { Button, notification } from '@universe-ui/vue'
import { onBeforeUnmount, ref } from 'vue'

const stage = ref<HTMLElement | null>(null)
const handles = ref<NotificationHandle[]>([])
const applied = ref(false)

function reset() {
  handles.value.forEach(handle => handle.close())
  handles.value = []
  notification.config({
    max: 0,
    top: 16,
    right: 16,
    container: null,
  })
  applied.value = false
}

function showGroup() {
  reset()
  if (!stage.value)
    return
  notification.config({
    max: 2,
    top: 12,
    right: 12,
    container: stage.value,
  })
  applied.value = true
  const messages = [
    { type: 'info' as const, content: '第一条通知：最新通知显示在最上方。' },
    { type: 'success' as const, content: '第二条通知：容器偏移设置为 top 12 / right 12。' },
    { type: 'warning' as const, content: '第三条通知：超出 max 2 后，最早的一条被移除。' },
  ]
  handles.value = messages.map(message => notification.show({
    ...message,
    duration: 0,
  }))
}

onBeforeUnmount(reset)
</script>

<template>
  <div class="notification-config">
    <div class="ud-demo-row">
      <Button @click="showGroup">
        应用配置并发送 3 条
      </Button>
      <Button
        type="secondary"
        :disabled="!applied"
        @click="reset"
      >
        恢复默认配置
      </Button>
    </div>
    <p class="notification-config__hint">
      配置：<code>max: 2, top: 12, right: 12, container: 当前演示容器</code>。
      通知会被挂载到下方容器内，最多同时显示 2 条；演示期间全局配置生效，可点击「恢复默认配置」或离开页面后自动还原。
    </p>
    <div
      ref="stage"
      class="notification-config__stage"
      :class="{ 'is-active': applied }"
    >
      <span
        v-if="!applied"
        class="notification-config__placeholder"
      >通知将在这里显示</span>
    </div>
  </div>
</template>

<style scoped>
.notification-config {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.notification-config__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.notification-config__hint code {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-caption);
}

.notification-config__stage {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 280px;
  overflow: hidden;
  background: var(--ud-color-bg-1);
  border: 1px dashed var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  transform: translateZ(0);
}

.notification-config__stage.is-active {
  border-style: solid;
}

.notification-config__placeholder {
  position: absolute;
  top: 50%;
  left: 50%;
  color: var(--ud-color-text-placeholder);
  font-size: var(--ud-font-size-body-sm);
  transform: translate(-50%, -50%);
}
</style>
