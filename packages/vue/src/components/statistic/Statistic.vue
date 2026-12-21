<script setup lang="ts">
import type { StatisticProps } from './types'
import { computed } from 'vue'

const props = withDefaults(defineProps<StatisticProps>(), {
  title: '',
  value: '',
  groupSeparator: ',',
  decimalSeparator: '.',
  prefix: '',
  suffix: '',
})

const formatted = computed(() => {
  if (props.formatter)
    return props.formatter(props.value)
  if (props.value === '' || props.value == null)
    return ''
  if (typeof props.value === 'string' && Number.isNaN(Number(props.value)))
    return props.value
  const numeric = typeof props.value === 'number'
    ? props.value
    : Number(props.value)
  if (!Number.isFinite(numeric))
    return String(props.value)
  const precision = props.precision == null
    ? undefined
    : Math.max(0, Math.floor(props.precision))
  const fixed = precision == null
    ? String(numeric)
    : numeric.toFixed(precision)
  const negative = fixed.startsWith('-')
  const [integer, fraction] = (negative
    ? fixed.slice(1)
    : fixed).split('.')
  const grouped = integer!.replace(/\B(?=(\d{3})+(?!\d))/g, props.groupSeparator)
  const decimal = fraction == null
    ? ''
    : `${props.decimalSeparator}${fraction}`
  return `${negative ? '-' : ''}${grouped}${decimal}`
})
</script>

<template>
  <div class="ud-statistic">
    <div
      v-if="title || $slots.title"
      class="ud-statistic__title"
    >
      <slot name="title">
        {{ title }}
      </slot>
    </div>
    <div class="ud-statistic__value-row">
      <span
        v-if="prefix || $slots.prefix"
        class="ud-statistic__prefix"
      >
        <slot name="prefix">
          {{ prefix }}
        </slot>
      </span>
      <span class="ud-statistic__value">
        <slot
          name="value"
          :formatted="formatted"
        >
          {{ formatted }}
        </slot>
      </span>
      <span
        v-if="suffix || $slots.suffix"
        class="ud-statistic__suffix"
      >
        <slot name="suffix">
          {{ suffix }}
        </slot>
      </span>
    </div>
  </div>
</template>
