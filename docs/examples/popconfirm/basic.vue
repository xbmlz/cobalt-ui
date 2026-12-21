<script setup lang="ts">
import { Button, Popconfirm } from '@universe-ui/vue'
import { ref } from 'vue'

const result = ref('尚未操作')
</script>

<template>
  <div class="popconfirm-demo">
    <Popconfirm
      title="确认删除该成员？"
      description="删除后无法恢复。"
      ok-text="删除"
      cancel-text="保留"
      ok-type="danger"
      @confirm="result = '已确认删除'"
      @cancel="result = '已取消'"
    >
      <Button type="danger">
        删除成员
      </Button>
    </Popconfirm>
    <span class="popconfirm-demo__result">{{ result }}</span>
  </div>
</template>

<style scoped>
.popconfirm-demo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.popconfirm-demo__result {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
}
</style>
