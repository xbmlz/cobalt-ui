<script setup lang="ts">
import { ref } from 'vue'
import { Button, Input, Popover } from '@universe-ui/vue'

const open = ref(false)
const note = ref('')
</script>

<template>
  <div class="ud-demo-row">
    <Popover
      v-model:open="open"
      trigger="click"
      type="info"
      title="邀请成员"
      width="280px"
    >
      <Button type="primary">
        邀请成员
      </Button>
      <template #content>
        <div class="popover-anatomy">
          <p class="popover-anatomy__text">
            标题、类型图标、正文与操作按钮组合在带描边和投影的卡片中。
          </p>
          <Input
            v-model="note"
            placeholder="添加备注（可选）"
          />
        </div>
      </template>
      <template #footer>
        <Button
          type="secondary"
          size="sm"
          @click="open = false"
        >
          取消
        </Button>
        <Button
          type="primary"
          size="sm"
          @click="open = false"
        >
          发送邀请
        </Button>
      </template>
    </Popover>
  </div>
</template>

<style scoped>
.popover-anatomy {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.popover-anatomy__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
