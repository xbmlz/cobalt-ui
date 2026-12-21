<script setup lang="ts">
import { Statistic } from '@universe-ui/vue'
</script>

<template>
  <div class="statistic-demo">
    <Statistic
      title="月度预算"
      :value="1280"
      :precision="2"
      prefix="¥"
      suffix="元"
    />
    <Statistic
      title="同比增长"
      :value="18.5"
      :precision="1"
      suffix="%"
    />
  </div>
</template>

<style scoped>
.statistic-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}
</style>
