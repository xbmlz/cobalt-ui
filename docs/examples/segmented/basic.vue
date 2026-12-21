<script setup lang="ts">
import { Segmented } from '@universe-ui/vue'
import { ref } from 'vue'

const value = ref('week')
const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]
</script>

<template>
  <div class="segmented-demo">
    <Segmented
      v-model="value"
      :options="options"
      aria-label="时间粒度"
    />
    <span class="segmented-demo__value">当前：{{ value }}</span>
  </div>
</template>

<style scoped>
.segmented-demo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.segmented-demo__value {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
}
</style>
