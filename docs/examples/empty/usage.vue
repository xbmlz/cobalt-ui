<script setup lang="ts">
import { Button, Empty } from '@universe-ui/vue'
import { ref } from 'vue'

const keyword = ref('季度汇报')
</script>

<template>
  <div class="empty-usage">
    <div class="empty-usage__bar">
      <span class="empty-usage__filter">筛选：{{ keyword }}</span>
      <Button
        type="secondary"
        size="sm"
        @click="keyword = ''"
      >
        清空筛选
      </Button>
    </div>
    <Empty
      title="没有找到匹配的内容"
      description="当前筛选条件下没有结果，可以调整关键词或清空筛选后重试。"
    >
      <template #actions>
        <Button
          type="primary"
          @click="keyword = ''"
        >
          清空筛选
        </Button>
      </template>
    </Empty>
  </div>
</template>

<style scoped>
.empty-usage {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  padding: 24px;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.empty-usage__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.empty-usage__filter {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
