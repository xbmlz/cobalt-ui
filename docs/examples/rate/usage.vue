<script setup lang="ts">
import { Rate } from '@universe-ui/vue'
import { ref } from 'vue'

const score = ref(0)
</script>

<template>
  <div class="rate-usage">
    <Rate
      v-model="score"
      show-text
    />
    <span class="rate-usage__value">
      默认 5 颗星：{{ score > 0 ? `${score} 分` : '尚未评分' }}
    </span>
  </div>
</template>

<style scoped>
.rate-usage {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.rate-usage__value {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
