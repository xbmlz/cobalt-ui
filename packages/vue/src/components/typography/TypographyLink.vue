<script setup lang="ts">
import type { TypographyLinkProps } from './types'
import { computed } from 'vue'
import { ellipsisRows, typographyClassList } from './utils'

const props = withDefaults(defineProps<TypographyLinkProps>(), {
  disabled: false,
  strong: false,
  italic: false,
  underline: false,
  delete: false,
  code: false,
  mark: false,
  keyboard: false,
})

const tag = computed(() => props.disabled ? 'span' : 'a')
const rows = computed(() => ellipsisRows(props.ellipsis))
const classes = computed(() => [
  ...typographyClassList(props),
  'ud-typography--link',
  {
    'ud-typography--ellipsis': rows.value === 1,
    'ud-typography--ellipsis-multi': rows.value > 1,
  },
])
const style = computed(() => rows.value > 1
  ? {
      '--ud-typography-clamp': String(rows.value),
    }
  : {})
const linkHref = computed(() => props.disabled ? undefined : props.href)
const linkTarget = computed(() => props.disabled ? undefined : props.target)
</script>

<template>
  <component
    :is="tag"
    :class="classes"
    :style="style"
    :href="linkHref"
    :target="linkTarget"
    :aria-disabled="disabled || undefined"
  >
    <slot />
  </component>
</template>
