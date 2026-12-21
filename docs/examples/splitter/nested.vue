<script setup lang="ts">
import { Splitter, SplitterPanel } from '@universe-ui/vue'
</script>

<template>
  <div class="splitter-nested-demo">
    <Splitter label="调整编辑区与预览区">
      <SplitterPanel
        :default-size="45"
        :min="30"
      >
        <Splitter
          layout="vertical"
          label="调整编辑区上下区域"
        >
          <SplitterPanel
            :default-size="45"
            :min="25"
          >
            <div class="splitter-nested-demo__pane splitter-nested-demo__pane--muted">
              文件树
            </div>
          </SplitterPanel>
          <SplitterPanel>
            <div class="splitter-nested-demo__pane">
              代码编辑区
            </div>
          </SplitterPanel>
        </Splitter>
      </SplitterPanel>
      <SplitterPanel>
        <div class="splitter-nested-demo__pane splitter-nested-demo__pane--muted">
          预览区
        </div>
      </SplitterPanel>
    </Splitter>
  </div>
</template>

<style scoped>
.splitter-nested-demo {
  box-sizing: border-box;
  width: 100%;
  height: 280px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-nested-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-nested-demo__pane--muted {
  background: var(--ud-color-bg-2);
}
</style>
