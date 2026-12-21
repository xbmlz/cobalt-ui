<script setup lang="ts">
import { Tag } from '@universe-ui/vue'
</script>

<template>
  <div class="tag-types-demo">
    <Tag
      variant="property"
      color="blue"
    >
      属性标签
    </Tag>
    <Tag
      variant="option"
      color="neutral"
      closable
    >
      选项标签
    </Tag>
    <Tag
      variant="status"
      status="success"
    >
      已完成
    </Tag>
    <Tag
      variant="avatar"
      avatar-name="林安"
    >
      林安
    </Tag>
  </div>
</template>

<style scoped>
.tag-types-demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>
