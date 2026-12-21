<script setup lang="ts">
import { Splitter, SplitterPanel } from '@universe-ui/vue'
</script>

<template>
  <div class="splitter-vertical-demo">
    <Splitter
      layout="vertical"
      label="调整上下区域高度"
    >
      <SplitterPanel
        :default-size="40"
        :min="20"
        :max="80"
      >
        <div class="splitter-vertical-demo__pane splitter-vertical-demo__pane--top">
          上方面板
        </div>
      </SplitterPanel>
      <SplitterPanel>
        <div class="splitter-vertical-demo__pane">
          下方面板
        </div>
      </SplitterPanel>
    </Splitter>
  </div>
</template>

<style scoped>
.splitter-vertical-demo {
  box-sizing: border-box;
  width: 100%;
  height: 240px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-vertical-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-vertical-demo__pane--top {
  background: var(--ud-color-bg-2);
}
</style>
