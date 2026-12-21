<script setup lang="ts">
import { Button, Popover } from '@universe-ui/vue'
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <div class="ud-demo-row">
    <Popover
      v-model:open="open"
      trigger="click"
      title="卡片样式"
      content="背景使用 --ud-color-bg-surface，描边使用 --ud-color-border-card，投影使用 --ud-shadow-down-s4，圆角使用 --ud-radius-s。"
    >
      <Button type="secondary">
        查看卡片样式
      </Button>
      <template #footer>
        <Button
          type="primary"
          size="sm"
          @click="open = false"
        >
          知道了
        </Button>
      </template>
    </Popover>
  </div>
</template>
