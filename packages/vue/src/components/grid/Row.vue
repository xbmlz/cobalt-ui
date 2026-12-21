<script setup lang="ts">
import type { GridBreakpoint, RowGutter, RowGutterValue, RowProps } from './types'
import { computed } from 'vue'

const props = withDefaults(defineProps<RowProps>(), {
  gutter: 0,
  align: 'top',
  justify: 'start',
  wrap: true,
})

const breakpoints: GridBreakpoint[] = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']

function normalizeGutter(gutter: RowGutter): [RowGutterValue, RowGutterValue] {
  if (Array.isArray(gutter))
    return [gutter[0] ?? 0, gutter[1] ?? 0]
  return [gutter, 0]
}

function setGutterVars(
  target: Record<string, string>,
  axis: 'x' | 'y',
  value: RowGutterValue,
) {
  if (typeof value === 'number') {
    target[`--ud-row-gutter-${axis}-base`] = `${value}px`
    return
  }
  for (const breakpoint of breakpoints) {
    const size = value[breakpoint]
    if (typeof size === 'number')
      target[`--ud-row-gutter-${axis}-${breakpoint}`] = `${size}px`
  }
}

const style = computed(() => {
  const [horizontal, vertical] = normalizeGutter(props.gutter ?? 0)
  const vars: Record<string, string> = {}
  setGutterVars(vars, 'x', horizontal)
  setGutterVars(vars, 'y', vertical)
  return vars
})
</script>

<template>
  <div
    class="ud-row"
    :class="[
      `ud-row--align-${align}`,
      `ud-row--justify-${justify}`,
      { 'ud-row--nowrap': !wrap },
    ]"
    :style="style"
  >
    <slot />
  </div>
</template>
