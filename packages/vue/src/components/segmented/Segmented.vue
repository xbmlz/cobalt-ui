<script setup lang="ts">
import type { SegmentedOption, SegmentedProps, SegmentedValue } from './types'
import { computed, useTemplateRef } from 'vue'
import ParkIcon from '../../internal/park-icon.vue'

const props = withDefaults(defineProps<SegmentedProps>(), {
  options: () => [],
  disabled: false,
  size: 'md',
  block: false,
  vertical: false,
})

const emit = defineEmits<{ change: [value: SegmentedValue] }>()
const model = defineModel<SegmentedValue | undefined>({ default: undefined })
const rootRef = useTemplateRef<HTMLElement>('root')

const selected = computed<SegmentedValue | undefined>(() => {
  const current = model.value
  if (props.options.some(option => option.value === current))
    return current
  return props.options.find(option => !option.disabled)?.value
})

function isSelected(option: SegmentedOption) {
  return selected.value === option.value
}

function select(option: SegmentedOption) {
  if (props.disabled || option.disabled || option.value === selected.value)
    return
  model.value = option.value
  emit('change', option.value)
}

function onKeydown(event: KeyboardEvent) {
  const keys = [
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'Home',
    'End',
  ]
  if (!keys.includes(event.key))
    return
  event.preventDefault()
  const buttons = Array.from(
    rootRef.value?.querySelectorAll<HTMLButtonElement>('.ud-segmented__item:not(:disabled)') ?? [],
  )
  if (!buttons.length)
    return
  const current = buttons.indexOf(event.currentTarget as HTMLButtonElement)
  let next = current
  if (event.key === 'Home')
    next = 0
  else if (event.key === 'End')
    next = buttons.length - 1
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
    next = (current - 1 + buttons.length) % buttons.length
  else
    next = (current + 1) % buttons.length
  const target = buttons[next]
  target?.focus()
  if (target) {
    const option = props.options[Number(target.dataset.index)]
    if (option)
      select(option)
  }
}
</script>

<template>
  <div
    ref="root"
    class="ud-segmented"
    :class="[
      `ud-segmented--${size}`,
      {
        'ud-segmented--block': block,
        'ud-segmented--vertical': vertical,
      },
    ]"
    role="radiogroup"
    :aria-label="ariaLabel"
  >
    <button
      v-for="(option, index) in options"
      :key="String(option.value)"
      type="button"
      class="ud-segmented__item"
      :class="{ 'is-selected': isSelected(option) }"
      :data-index="index"
      role="radio"
      :aria-checked="isSelected(option)"
      :tabindex="isSelected(option) ? 0 : -1"
      :disabled="disabled || option.disabled"
      @click="select(option)"
      @keydown="onKeydown"
    >
      <span
        v-if="option.icon || $slots.icon"
        class="ud-segmented__icon"
      >
        <slot
          name="icon"
          :option="option"
          :selected="isSelected(option)"
        >
          <ParkIcon
            v-if="option.icon"
            :icon="option.icon"
          />
        </slot>
      </span>
      <span class="ud-segmented__label">
        <slot
          name="option"
          :option="option"
          :selected="isSelected(option)"
        >
          {{ option.label ?? option.value }}
        </slot>
      </span>
    </button>
  </div>
</template>
