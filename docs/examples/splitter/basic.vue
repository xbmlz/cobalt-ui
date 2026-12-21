<script setup lang="ts">
import { Splitter, SplitterPanel } from '@universe-ui/vue'
</script>

<template>
  <div class="splitter-basic-demo">
    <Splitter label="调整左右面板宽度">
      <SplitterPanel
        :default-size="35"
        :min="20"
        :max="80"
      >
        <div class="splitter-basic-demo__pane splitter-basic-demo__pane--start">
          左侧面板
        </div>
      </SplitterPanel>
      <SplitterPanel>
        <div class="splitter-basic-demo__pane">
          右侧面板
        </div>
      </SplitterPanel>
    </Splitter>
  </div>
</template>

<style scoped>
.splitter-basic-demo {
  box-sizing: border-box;
  width: 100%;
  height: 200px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-basic-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-basic-demo__pane--start {
  background: var(--ud-color-bg-2);
}
</style>
