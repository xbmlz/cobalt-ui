<script setup lang="ts">
import { Splitter, SplitterPanel } from '@universe-ui/vue'
import { ref } from 'vue'

const sizes = ref([50, 50])
</script>

<template>
  <div class="splitter-a11y-demo">
    <div class="splitter-a11y-demo__stage">
      <Splitter
        v-model:sizes="sizes"
        :step="5"
        label="调整编辑器与预览区宽度"
      >
        <SplitterPanel
          :min="20"
          :max="80"
          collapsible
        >
          <div class="splitter-a11y-demo__pane splitter-a11y-demo__pane--muted">
            编辑器 · {{ sizes[0] }}%
          </div>
        </SplitterPanel>
        <SplitterPanel :min="20" :max="80">
          <div class="splitter-a11y-demo__pane">
            预览区 · {{ sizes[1] }}%
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
    <p class="splitter-a11y-demo__hint">
      聚焦分隔条后使用左右方向键按 5% 调整，Home / End 跳到最小 / 最大值，Enter / Space 折叠或展开面板。
    </p>
  </div>
</template>

<style scoped>
.splitter-a11y-demo__stage {
  box-sizing: border-box;
  width: 100%;
  height: 160px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-a11y-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-a11y-demo__pane--muted {
  background: var(--ud-color-bg-2);
}

.splitter-a11y-demo {
  box-sizing: border-box;
  width: 100%;
}

.splitter-a11y-demo__hint {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
