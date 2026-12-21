<script setup lang="ts">
import { Button, toast } from '@universe-ui/vue'

function save() {
  toast.success('更改已保存。')
}
</script>

<template>
  <div class="toast-usage">
    <div class="ud-demo-row">
      <Button
        type="primary"
        @click="save"
      >
        保存更改
      </Button>
      <Button
        type="secondary"
        @click="save"
      >
        保存并返回
      </Button>
    </div>
    <p class="toast-usage__hint">
      两个入口针对同一操作给出相同类型与文案的轻量反馈，不打断当前操作。
    </p>
  </div>
</template>

<style scoped>
.toast-usage {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.toast-usage__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
