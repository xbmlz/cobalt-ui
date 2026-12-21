<script setup lang="ts">
import { Splitter, SplitterPanel } from '@universe-ui/vue'
</script>

<template>
  <div class="splitter-constraints-demo">
    <div class="splitter-constraints-demo__block">
      <Splitter label="带最小和最大尺寸的面板">
        <SplitterPanel
          :default-size="30"
          :min="20"
          :max="45"
        >
          <div class="splitter-constraints-demo__pane splitter-constraints-demo__pane--muted">
            左 20%–45%
          </div>
        </SplitterPanel>
        <SplitterPanel
          :min="30"
          :max="80"
        >
          <div class="splitter-constraints-demo__pane">
            右 30%–80%
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
    <div class="splitter-constraints-demo__block">
      <Splitter label="固定宽度的面板">
        <SplitterPanel
          :default-size="30"
          :resizable="false"
        >
          <div class="splitter-constraints-demo__pane splitter-constraints-demo__pane--muted">
            固定面板
          </div>
        </SplitterPanel>
        <SplitterPanel>
          <div class="splitter-constraints-demo__pane">
            相邻面板不可拖拽调整
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
    <div class="splitter-constraints-demo__block">
      <Splitter
        disabled
        label="已禁用的分隔条"
      >
        <SplitterPanel :default-size="40">
          <div class="splitter-constraints-demo__pane splitter-constraints-demo__pane--muted">
            禁用状态
          </div>
        </SplitterPanel>
        <SplitterPanel>
          <div class="splitter-constraints-demo__pane">
            不可调整
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
  </div>
</template>

<style scoped>
.splitter-constraints-demo {
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.splitter-constraints-demo__block {
  height: 96px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-constraints-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-constraints-demo__pane--muted {
  background: var(--ud-color-bg-2);
}
</style>
