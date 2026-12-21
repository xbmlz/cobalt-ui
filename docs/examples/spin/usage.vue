<script setup lang="ts">
import { Button, Spin } from '@universe-ui/vue'
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <div class="spin-usage">
    <div class="ud-demo-row">
      <Button @click="loading = !loading">
        {{ loading ? '完成加载' : '重新加载' }}
      </Button>
      <span class="spin-usage__hint">
        加载开始即显示，加载完成后立即消失
      </span>
    </div>
    <div class="spin-usage__stage">
      <Spin
        :spinning="loading"
        tip="正在加载…"
      />
    </div>
  </div>
</template>

<style scoped>
.spin-usage {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.spin-usage__hint {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.spin-usage__stage {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 96px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}
</style>
