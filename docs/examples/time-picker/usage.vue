<script setup lang="ts">
import { TimePicker } from '@universe-ui/vue'
import { ref } from 'vue'

const value = ref<string | null>('09:30')
</script>

<template>
  <div class="time-usage">
    <div class="ud-doc-field">
      <TimePicker
        v-model="value"
        label="预约时间"
        :minute-step="30"
        style="width: 240px"
      />
      <span class="ud-doc-value">{{ value ?? '未选择' }}</span>
    </div>
    <p class="time-usage__hint">
      时间间隔大于等于 15 分钟时使用时分合并选项；这里以 30 分钟为步进，点击选择器外保存，按 Esc 取消本次草稿。
    </p>
  </div>
</template>

<style scoped>
.time-usage {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.ud-doc-field {
  display: flex;
  align-items: flex-end;
  gap: 16px;
}

.ud-doc-value {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
}

.time-usage__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
