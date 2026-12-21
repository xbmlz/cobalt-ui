<script setup lang="ts">
import type { TypographyTitleProps } from './types'
import { CheckSmall, Copy } from '@icon-park/vue-next'
import { computed, useTemplateRef } from 'vue'
import ParkIcon from '../../internal/park-icon.vue'
import { ellipsisRows, typographyClassList, useTypographyCopy } from './utils'

const props = withDefaults(defineProps<TypographyTitleProps>(), {
  level: 1,
  disabled: false,
  copyable: false,
  strong: false,
  italic: false,
  underline: false,
  delete: false,
  code: false,
  mark: false,
  keyboard: false,
})

const tag = computed(() => `h${props.level}`)
const rows = computed(() => ellipsisRows(props.ellipsis))
const classes = computed(() => [
  ...typographyClassList(props),
  'ud-typography--title',
  `ud-typography--h${props.level}`,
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
const contentRef = useTemplateRef<HTMLElement>('content')
const { copied, copy } = useTypographyCopy()

function handleCopy() {
  copy(contentRef.value?.textContent ?? '')
}
</script>

<template>
  <component
    :is="tag"
    ref="content"
    :class="classes"
    :style="style"
  >
    <slot />
    <button
      v-if="copyable"
      type="button"
      class="ud-typography__copy"
      :aria-label="copied ? '已复制' : '复制'"
      @click.stop="handleCopy"
    >
      <ParkIcon :icon="copied ? CheckSmall : Copy" />
    </button>
  </component>
</template>
