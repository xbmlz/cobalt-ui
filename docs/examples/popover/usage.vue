<script setup lang="ts">
import { Button, Popover } from '@universe-ui/vue'
</script>

<template>
  <div class="ud-demo-row">
    <Popover
      title="空间配额说明"
      content="免费空间包含 5GB 存储，升级后可获得更多容量与协作席位。"
    >
      <Button type="secondary">
        了解配额
      </Button>
    </Popover>
  </div>
</template>
