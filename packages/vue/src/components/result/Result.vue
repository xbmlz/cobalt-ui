<script setup lang="ts">
import type { Component } from 'vue'
import type { ResultProps, ResultStatus } from './types'
import { Attention, CheckOne, CloseOne, Info } from '@icon-park/vue-next'
import { computed } from 'vue'
import ParkIcon from '../../internal/park-icon.vue'

const props = withDefaults(defineProps<ResultProps>(), {
  status: 'info',
  title: '',
  subTitle: '',
})

const ICONS: Partial<Record<ResultStatus, Component>> = {
  info: Info,
  success: CheckOne,
  error: CloseOne,
  warning: Attention,
}

const isCode = computed(() => ['404', '403', '500'].includes(props.status))
const resolvedIcon = computed(() => props.icon ?? ICONS[props.status])
</script>

<template>
  <div
    class="ud-result"
    :class="`ud-result--${status}`"
  >
    <div
      class="ud-result__icon"
      aria-hidden="true"
    >
      <slot name="icon">
        <span
          v-if="isCode"
          class="ud-result__code"
        >{{ status }}</span>
        <ParkIcon
          v-else-if="resolvedIcon"
          :icon="resolvedIcon"
          theme="filled"
        />
      </slot>
    </div>
    <div
      v-if="title || $slots.title"
      class="ud-result__title"
    >
      <slot name="title">
        {{ title }}
      </slot>
    </div>
    <div
      v-if="subTitle || $slots.subTitle"
      class="ud-result__subtitle"
    >
      <slot name="subTitle">
        {{ subTitle }}
      </slot>
    </div>
    <div
      v-if="$slots.default || $slots.content"
      class="ud-result__content"
    >
      <slot />
      <slot name="content" />
    </div>
    <div
      v-if="$slots.extra"
      class="ud-result__extra"
    >
      <slot name="extra" />
    </div>
  </div>
</template>
