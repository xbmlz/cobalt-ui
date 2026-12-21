<script setup lang="ts">
import { Button, Splitter, SplitterPanel } from '@universe-ui/vue'
import { ref } from 'vue'

interface DynamicPanel {
  id: number
  title: string
}

let nextId = 4
const panels = ref<DynamicPanel[]>([
  { id: 1, title: '面板 1' },
  { id: 2, title: '面板 2' },
  { id: 3, title: '面板 3' },
])
const sizes = ref([33.33, 33.33, 33.34])

function rebalance() {
  const count = panels.value.length
  const each = Math.floor((100 / count) * 100) / 100
  sizes.value = panels.value.map((_, index) =>
    index === count - 1 ? Math.round((100 - each * (count - 1)) * 100) / 100 : each,
  )
}

function addPanel() {
  const id = nextId++
  panels.value.push({ id, title: `面板 ${panels.value.length + 1}` })
  rebalance()
}

function removePanel() {
  if (panels.value.length <= 2)
    return
  panels.value.pop()
  rebalance()
}
</script>

<template>
  <div class="splitter-dynamic-demo">
    <div class="splitter-dynamic-demo__actions">
      <Button
        type="secondary"
        size="sm"
        @click="addPanel"
      >
        添加面板
      </Button>
      <Button
        type="secondary"
        size="sm"
        :disabled="panels.length <= 2"
        @click="removePanel"
      >
        移除面板
      </Button>
    </div>
    <div class="splitter-dynamic-demo__stage">
      <Splitter
        v-model:sizes="sizes"
        label="动态面板宽度"
      >
        <SplitterPanel
          v-for="panel in panels"
          :key="panel.id"
        >
          <div class="splitter-dynamic-demo__pane">
            {{ panel.title }}
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
  </div>
</template>

<style scoped>
.splitter-dynamic-demo {
  box-sizing: border-box;
  width: 100%;
}

.splitter-dynamic-demo__actions {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.splitter-dynamic-demo__stage {
  box-sizing: border-box;
  width: 100%;
  height: 160px;
  overflow: hidden;
  border: var(--ud-border-width) solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
}

.splitter-dynamic-demo__pane {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background: var(--ud-color-bg-2);
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
