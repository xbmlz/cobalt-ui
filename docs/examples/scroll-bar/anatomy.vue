<script setup lang="ts">
import { ScrollBar } from '@universe-ui/vue'

const rows = Array.from({ length: 9 }, (_, index) => `滚动内容 ${index + 1}`)
</script>

<template>
  <div class="scroll-anatomy">
    <div class="scroll-anatomy__panel">
      <span class="scroll-anatomy__title">滚动视窗</span>
      <ScrollBar
        always
        class="scroll-anatomy__box"
      >
        <div class="scroll-anatomy__content">
          <div
            v-for="row in rows"
            :key="row"
            class="scroll-anatomy__row"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
    </div>
    <ul class="scroll-anatomy__legend">
      <li><strong>滑块 Thumb</strong>：右侧可拖动的深色条，长度反映可视内容比例。</li>
      <li><strong>轨道 Track</strong>：滑块移动的透明区域，点击可跳转到对应位置。</li>
      <li><strong>滚动视窗</strong>：固定高度的容器，超出部分被裁切。</li>
      <li><strong>滚动内容</strong>：列表行；内容溢出时轨道与滑块才会出现。</li>
    </ul>
  </div>
</template>

<style scoped>
.scroll-anatomy {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 24px;
  width: 100%;
}

.scroll-anatomy__panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.scroll-anatomy__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.scroll-anatomy__box {
  width: 220px;
  height: 180px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.scroll-anatomy__content {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 18px 10px 10px;
}

.scroll-anatomy__row {
  flex: none;
  min-height: 32px;
  padding: 0 10px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: 32px;
  background: var(--ud-color-bg-1);
  border-radius: var(--ud-radius-s);
}

.scroll-anatomy__legend {
  display: flex;
  flex: 1;
  min-width: 220px;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding-left: 18px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.scroll-anatomy__legend strong {
  color: var(--ud-color-text);
  font-weight: var(--ud-font-weight-medium);
}
</style>
