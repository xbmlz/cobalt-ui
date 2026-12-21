<script setup lang="ts">
import { Avatar, Button, Drawer, Tag } from '@universe-ui/vue'
import { ref } from 'vue'

const open = ref(false)
const last = ref('—')

const actions = [
  { text: '编辑', onClick: () => (last.value = '编辑') },
  { text: '分享', onClick: () => (last.value = '分享') },
]
</script>

<template>
  <div class="ud-demo-row">
    <Button @click="open = true">
      查看抽屉组成
    </Button>
    <Drawer
      v-model:open="open"
      size="md"
      title="任务详情"
      description="标题区、内容区与操作区固定在各自位置。"
      :actions="actions"
      footer-align="right"
      ok-text="保存"
      cancel-text="取消"
    >
      <template #prefix>
        <Avatar
          name="林七七"
          :size="40"
        />
      </template>
      <template #tag>
        <Tag color="blue">
          进行中
        </Tag>
      </template>
      <p class="drawer-anatomy__text">
        内容区承载文本、表单或表格；超出高度时独立滚动，不带动标题区与操作区。
      </p>
      <template #footer-extra>
        <span class="drawer-anatomy__extra">草稿已自动保存</span>
      </template>
    </Drawer>
    <p class="drawer-anatomy__hint">
      标题区（头像、标题、标签、描述、操作）／内容区／操作区（辅助信息与按钮）。最近操作：{{ last }}
    </p>
  </div>
</template>

<style scoped>
.drawer-anatomy__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.drawer-anatomy__extra {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.drawer-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
