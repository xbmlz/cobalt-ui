<script setup lang="ts">
import { ProSkeleton } from '@universe-ui/pro'
</script>

<template>
  <div class="pro-skeleton-result-demo">
    <ProSkeleton
      type="result"
      active
    />
  </div>
</template>

<style scoped>
.pro-skeleton-result-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-1);
}
</style>
