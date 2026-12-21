<script setup lang="ts">
import { Button, notification } from '@universe-ui/vue'

function open() {
  const handle = notification.show({
    type: 'info',
    title: '系统维护通知',
    content: '服务将于今晚 23:00 进行维护，预计持续 30 分钟。',
    duration: 0,
    actions: [
      { text: '知道了', onClick: () => handle.close() },
    ],
  })
}
</script>

<template>
  <div class="ud-demo-row">
    <Button @click="open">
      发送系统通知
    </Button>
  </div>
</template>
