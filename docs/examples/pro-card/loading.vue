<script setup lang="ts">
import { ProCard } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { ref } from 'vue'

const loading = ref(true)
const selected = ref(false)
const dragging = ref(false)
</script>

<template>
  <div class="pro-card-loading-demo">
    <ProCard
      title="异步加载卡片"
      subtitle="loading 为 true 时主体渲染骨架屏"
      :loading="loading"
      :padding="16"
    >
      <template #extra>
        <Button
          size="sm"
          @click="loading = !loading"
        >
          {{ loading ? '完成加载' : '重新加载' }}
        </Button>
      </template>
      <p class="pro-card-loading-demo__text">
        内容加载完成。切换按钮可以观察骨架屏与 aria-busy 状态。
      </p>
    </ProCard>

    <ProCard
      title="交互状态卡片"
      :subtitle="selected ? '当前：已选中' : '当前：未选中'"
      hoverable
      clickable
      :selected="selected"
      shadow="s2"
      surface="muted"
      radius="l"
      :padding="16"
      @click="selected = !selected"
    >
      <p class="pro-card-loading-demo__text">
        点击卡片切换 selected，悬浮时提升阴影；同时设置了 shadow、surface、radius 与 padding。
      </p>
    </ProCard>

    <ProCard
      title="可拖拽卡片"
      :subtitle="dragging ? '拖拽中…' : '按住卡片拖拽'"
      draggable
      :dragging="dragging"
      :padding="16"
      @dragstart="dragging = true"
      @dragend="dragging = false"
    >
      <p class="pro-card-loading-demo__text">
        启用 draggable 后触发原生拖拽，并通过 dragging 展示拖拽中状态。
      </p>
    </ProCard>
  </div>
</template>

<style scoped>
.pro-card-loading-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  align-items: start;
}

.pro-card-loading-demo__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
  line-height: 22px;
}
</style>
