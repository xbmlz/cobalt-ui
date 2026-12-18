<script setup lang="ts">
import { ProSkeleton } from '@universe-ui/pro'
</script>

<template>
  <div class="pro-skeleton-demo">
    <ProSkeleton
      type="list"
      :rows="3"
      active
    />
    <ProSkeleton
      type="descriptions"
      :rows="2"
      :columns="2"
      active
    />
  </div>
</template>

<style scoped>
.pro-skeleton-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-1);
}
</style>
