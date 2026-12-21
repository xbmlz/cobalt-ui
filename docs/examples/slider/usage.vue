<script setup lang="ts">
import { Slider } from '@universe-ui/vue'
import { ref } from 'vue'

const volume = ref(40)
</script>

<template>
  <div class="slider-usage">
    <Slider
      v-model="volume"
      label="音量"
      :min="0"
      :max="100"
    />
    <span class="slider-usage__value">当前音量 {{ volume }}%</span>
  </div>
</template>

<style scoped>
.slider-usage {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 320px;
}

.slider-usage__value {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
