<script setup lang="ts">
import { Steps, StepsItem } from '@universe-ui/vue'
import { ref } from 'vue'

const active = ref(1)
</script>

<template>
  <div class="steps-usage">
    <Steps v-model="active">
      <StepsItem title="填写信息" />
      <StepsItem title="确认订单" />
      <StepsItem title="完成" />
    </Steps>
    <span class="steps-usage__hint">任务拆成 3–7 个有先后关系的步骤，标题用简短祈使句。</span>
  </div>
</template>

<style scoped>
.steps-usage {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.steps-usage__hint {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
