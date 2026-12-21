<script setup lang="ts">
import type { ColProps, ColSize, ColSizeObject, GridBreakpoint } from './types'
import { computed } from 'vue'

const props = defineProps<ColProps>()

const breakpoints: GridBreakpoint[] = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']
const columns = 24

function percent(value: number) {
  const clamped = Math.min(columns, Math.max(0, value))
  return `${(clamped / columns) * 100}%`
}

function normalizeSize(size: ColSize | undefined): ColSizeObject | undefined {
  if (size == null)
    return undefined
  return typeof size === 'number'
    ? { span: size }
    : size
}

function setSizeVars(target: Record<string, string>, suffix: string, size: ColSizeObject) {
  if (size.span != null) {
    const span = Math.min(columns, Math.max(0, size.span))
    target[`--ud-col-display-${suffix}`] = span === 0
      ? 'none'
      : 'block'
    if (size.flex == null) {
      target[`--ud-col-flex-${suffix}`] = '0 0 auto'
      target[`--ud-col-width-${suffix}`] = percent(span)
      target[`--ud-col-max-width-${suffix}`] = percent(span)
    }
  }
  if (size.flex != null) {
    target[`--ud-col-flex-${suffix}`] = String(size.flex)
    target[`--ud-col-width-${suffix}`] = 'auto'
    target[`--ud-col-max-width-${suffix}`] = 'none'
  }
  if (size.offset != null)
    target[`--ud-col-offset-${suffix}`] = percent(size.offset)
  if (size.push != null)
    target[`--ud-col-push-${suffix}`] = percent(size.push)
  if (size.pull != null)
    target[`--ud-col-pull-${suffix}`] = percent(size.pull)
  if (size.order != null)
    target[`--ud-col-order-${suffix}`] = String(size.order)
}

const style = computed(() => {
  const vars: Record<string, string> = {}
  setSizeVars(vars, 'base', {
    span: props.span ?? columns,
    offset: props.offset,
    push: props.push,
    pull: props.pull,
    order: props.order,
    flex: props.flex,
  })
  for (const breakpoint of breakpoints) {
    const size = normalizeSize(props[breakpoint])
    if (size)
      setSizeVars(vars, breakpoint, size)
  }
  return vars
})
</script>

<template>
  <div
    class="ud-col"
    :style="style"
  >
    <slot />
  </div>
</template>
