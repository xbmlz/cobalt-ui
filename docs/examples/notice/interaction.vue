<script setup lang="ts">
import { Button, Notice } from '@universe-ui/vue'
import { ref } from 'vue'

const open = ref(true)
const closeCount = ref(0)
const clickCount = ref(0)
</script>

<template>
  <div class="notice-interaction">
    <Notice
      v-model:open="open"
      type="warning"
      closable
      content="这条提示不会自动消失，也不会阻断页面其他操作；只有点击右侧关闭按钮才会关闭。"
      :actions="[{ text: '已了解' }]"
      @close="closeCount += 1"
    />
    <div class="notice-interaction__bar">
      <Button
        v-if="!open"
        size="sm"
        @click="open = true"
      >
        重新显示提示
      </Button>
      <Button
        size="sm"
        type="secondary"
        @click="clickCount += 1"
      >
        下方按钮可点击（{{ clickCount }}）
      </Button>
      <span class="notice-interaction__status">
        当前状态：{{ open ? '显示中' : '已关闭' }}，close 事件触发 {{ closeCount }} 次
      </span>
    </div>
  </div>
</template>

<style scoped>
.notice-interaction {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.notice-interaction__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.notice-interaction__status {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
