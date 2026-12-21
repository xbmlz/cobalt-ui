<script setup lang="ts">
import { Splitter, SplitterPanel } from '@universe-ui/vue'
import { ref } from 'vue'

const sizes = ref([40, 60])
const logs = ref<string[]>([])

function record(event: string, next: number[]) {
  const summary = next.map(value => value.toFixed(1)).join(' / ')
  logs.value = [`${event}: ${summary}`, ...logs.value].slice(0, 4)
}

function onResizeStart(next: number[]) {
  record('resizeStart', next)
}

function onResize(next: number[]) {
  record('resize', next)
}

function onResizeEnd(next: number[]) {
  record('resizeEnd', next)
}

function onCollapse(index: number, collapsed: boolean) {
  logs.value = [`collapse: 第 ${index + 1} 个面板 ${collapsed ? '已折叠' : '已展开'}`, ...logs.value].slice(0, 4)
}
</script>

<template>
  <div class="splitter-events-demo">
    <div class="splitter-events-demo__stage">
      <Splitter
        v-model:sizes="sizes"
        label="受控尺寸与事件示例"
        @resize-start="onResizeStart"
        @resize="onResize"
        @resize-end="onResizeEnd"
        @collapse="onCollapse"
      >
        <SplitterPanel
          :min="20"
          :max="80"
          collapsible
        >
          <div class="splitter-events-demo__pane splitter-events-demo__pane--muted">
            左侧面板
          </div>
        </SplitterPanel>
        <SplitterPanel :min="20" :max="80">
          <div class="splitter-events-demo__pane">
            右侧面板
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
    <p class="splitter-events-demo__summary">
      当前尺寸：{{ sizes[0] }}% / {{ sizes[1] }}%
    </p>
    <ul
      v-if="logs.length"
      class="splitter-events-demo__logs"
    >
      <li
        v-for="(line, index) in logs"
        :key="`${index}-${line}`"
      >
        {{ line }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.splitter-events-demo__stage {
  box-sizing: border-box;
  width: 100%;
  height: 150px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-events-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-events-demo__pane--muted {
  background: var(--ud-color-bg-2);
}

.splitter-events-demo {
  box-sizing: border-box;
  width: 100%;
}

.splitter-events-demo__summary {
  margin: 12px 0 4px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-events-demo__logs {
  margin: 0;
  padding: 0;
  color: var(--ud-color-text-secondary);
  font-family: var(--ud-font-family-mono, monospace);
  font-size: 12px;
  line-height: 20px;
  list-style: none;
}
</style>
