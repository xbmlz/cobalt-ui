<script setup lang="ts">
import { Splitter, SplitterPanel } from '@universe-ui/vue'
import { ref } from 'vue'

const sizes = ref([30, 45, 25])
</script>

<template>
  <div class="splitter-multiple-demo">
    <Splitter
      v-model:sizes="sizes"
      label="调整三栏宽度"
    >
      <SplitterPanel
        v-for="(size, index) in sizes"
        :key="index"
        :min="15"
      >
        <div
          class="splitter-multiple-demo__pane"
          :class="{ 'splitter-multiple-demo__pane--muted': index % 2 === 0 }"
        >
          面板 {{ index + 1 }} · {{ size }}%
        </div>
      </SplitterPanel>
    </Splitter>
  </div>
</template>

<style scoped>
.splitter-multiple-demo {
  box-sizing: border-box;
  width: 100%;
  height: 180px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-multiple-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.splitter-multiple-demo__pane--muted {
  background: var(--ud-color-bg-2);
}
</style>
