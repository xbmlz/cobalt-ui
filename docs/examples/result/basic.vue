<script setup lang="ts">
import { Button, Result } from '@universe-ui/vue'
</script>

<template>
  <div class="result-demo">
    <Result
      status="success"
      title="提交成功"
      sub-title="我们会在 24 小时内完成审核，并通过消息通知结果。"
    >
      <template #extra>
        <Button type="primary">
          查看详情
        </Button>
        <Button>
          返回列表
        </Button>
      </template>
    </Result>
  </div>
</template>

<style scoped>
.result-demo {
  width: 100%;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
