<script setup lang="ts">
import { Splitter, SplitterPanel } from '@universe-ui/vue'
import { ref } from 'vue'

const message = ref('悬停或聚焦分隔条显示折叠按钮，也可以双击分隔条切换折叠状态。')

function onCollapse(index: number, collapsed: boolean) {
  message.value = collapsed
    ? `已折叠第 ${index + 1} 个面板`
    : `已展开第 ${index + 1} 个面板`
}
</script>

<template>
  <div class="splitter-collapsible-demo">
    <div class="splitter-collapsible-demo__stage">
      <Splitter
        label="折叠与展开面板"
        @collapse="onCollapse"
      >
        <SplitterPanel
          :default-size="30"
          :min="15"
          collapsible
        >
          <div class="splitter-collapsible-demo__pane splitter-collapsible-demo__pane--muted">
            侧栏
          </div>
        </SplitterPanel>
        <SplitterPanel
          :default-size="30"
          :min="15"
          collapsible
        >
          <div class="splitter-collapsible-demo__pane">
            列表
          </div>
        </SplitterPanel>
        <SplitterPanel>
          <div class="splitter-collapsible-demo__pane splitter-collapsible-demo__pane--muted">
            详情
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
    <p class="splitter-collapsible-demo__message">
      {{ message }}
    </p>
  </div>
</template>

<style scoped>
.splitter-collapsible-demo__stage {
  box-sizing: border-box;
  width: 100%;
  height: 180px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-collapsible-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-collapsible-demo__pane--muted {
  background: var(--ud-color-bg-2);
}

.splitter-collapsible-demo {
  box-sizing: border-box;
  width: 100%;
}

.splitter-collapsible-demo__message {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
