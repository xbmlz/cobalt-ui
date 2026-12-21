<script setup lang="ts">
import { ScrollBar } from '@universe-ui/vue'

const shortRows = ['只有两条内容', '不会出现滚动条']
const manyRows = Array.from({ length: 12 }, (_, index) => `列表内容 ${index + 1}`)
</script>

<template>
  <div class="scroll-display">
    <div class="scroll-display__panel">
      <span class="scroll-display__title">内容不足：不渲染轨道</span>
      <ScrollBar
        always
        class="scroll-display__box"
      >
        <div class="scroll-display__list">
          <div
            v-for="row in shortRows"
            :key="row"
            class="scroll-display__row"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
      <span class="scroll-display__desc">内容高度小于容器时，即使设置 always 也没有轨道。</span>
    </div>
    <div class="scroll-display__panel">
      <span class="scroll-display__title">默认：悬停显示轨道</span>
      <ScrollBar class="scroll-display__box">
        <div class="scroll-display__list">
          <div
            v-for="row in manyRows"
            :key="row"
            class="scroll-display__row"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
      <span class="scroll-display__desc">指针移入容器时出现轨道，移出后隐藏。</span>
    </div>
    <div class="scroll-display__panel">
      <span class="scroll-display__title">native：平台原生滚动条</span>
      <ScrollBar
        native
        class="scroll-display__box"
      >
        <div class="scroll-display__list">
          <div
            v-for="row in manyRows"
            :key="row"
            class="scroll-display__row"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
      <span class="scroll-display__desc">隐藏自定义轨道，改用系统原生滚动条样式。</span>
    </div>
  </div>
</template>

<style scoped>
.scroll-display {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.scroll-display__panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.scroll-display__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.scroll-display__box {
  height: 150px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.scroll-display__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 18px 10px 10px;
}

.scroll-display__row {
  flex: none;
  min-height: 32px;
  padding: 0 10px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: 32px;
  background: var(--ud-color-bg-1);
  border-radius: var(--ud-radius-s);
}

.scroll-display__desc {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
