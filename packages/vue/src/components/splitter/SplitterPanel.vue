<script setup lang="ts">
import type { SplitterPanelProps } from './types'
import { computed, inject } from 'vue'
import { SPLITTER_KEY } from './context'

const props = withDefaults(defineProps<SplitterPanelProps & { splitterIndex?: number }>(), {
  resizable: true,
})

const splitter = inject(SPLITTER_KEY, null)
if (!splitter)
  throw new Error('SplitterPanel must be used inside Splitter')

const index = computed(() => props.splitterIndex ?? 0)
const size = computed(() => splitter.sizes.value[index.value] ?? 0)
const style = computed(() => ({ flexGrow: size.value }))
const collapsed = computed(() => size.value <= 0.01)
</script>

<template>
  <div
    class="ud-splitter__panel"
    :class="{ 'is-collapsed': collapsed }"
    :style="style"
  >
    <slot />
  </div>
</template>
