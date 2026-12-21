<script setup lang="ts">
import { Plus, Right } from '@icon-park/vue-next'
import { Button } from '@universe-ui/vue'
</script>

<template>
  <div class="button-content-demo">
    <div class="ud-demo-row">
      <Button type="primary">
        保存
      </Button>
      <Button type="secondary">
        取消
      </Button>
      <Button type="danger">
        删除
      </Button>
    </div>
    <div class="ud-demo-row">
      <Button
        type="secondary"
        :icon="Plus"
      >
        新建
      </Button>
      <Button
        type="secondary"
        :icon="Right"
        icon-position="right"
      >
        下一步
      </Button>
    </div>
  </div>
</template>

<style scoped>
.button-content-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
