<script setup lang="ts">
import { Stepper } from '@universe-ui/vue'
import { ref } from 'vue'

const quantity = ref(2)
</script>

<template>
  <div class="stepper-usage">
    <div class="stepper-usage__field">
      <Stepper
        v-model="quantity"
        label="购买数量"
        :min="1"
        :max="999"
      />
      <span class="stepper-usage__unit">件</span>
    </div>
    <span class="stepper-usage__hint">明确范围 1–999，仅支持正整数增减。</span>
  </div>
</template>

<style scoped>
.stepper-usage {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stepper-usage__field {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.stepper-usage__unit {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-control-height-md);
}

.stepper-usage__hint {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
