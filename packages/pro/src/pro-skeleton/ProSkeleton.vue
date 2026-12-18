<script setup lang="ts">
import type { ProSkeletonType } from './types'
import { Skeleton } from '@universe-ui/vue'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  type?: ProSkeletonType
  rows?: number
  columns?: number
  avatar?: boolean
  active?: boolean
  showHeader?: boolean
  bordered?: boolean
  label?: string
}>(), {
  type: 'list',
  rows: 4,
  columns: 3,
  avatar: true,
  active: false,
  showHeader: true,
  bordered: true,
  label: '加载中',
})

const rowCount = computed(() => Math.max(1, Math.floor(props.rows)))
const columnCount = computed(() => Math.max(1, Math.min(4, Math.floor(props.columns))))
const rootStyle = computed<Record<string, string>>(() => ({
  '--ud-pro-skeleton-columns': String(columnCount.value),
}))
</script>

<template>
  <section
    class="ud-pro-skeleton"
    :class="[
      `ud-pro-skeleton--${type}`,
      {
        'ud-pro-skeleton--active': active,
        'ud-pro-skeleton--bordered': bordered,
      },
    ]"
    :style="rootStyle"
    role="status"
    aria-busy="true"
    :aria-label="label"
  >
    <header
      v-if="showHeader"
      class="ud-pro-skeleton__header"
    >
      <Skeleton
        v-if="avatar && type === 'list'"
        variant="circle"
        :width="40"
        :height="40"
      />
      <div class="ud-pro-skeleton__heading">
        <Skeleton
          variant="rect"
          :width="type === 'result' ? 160 : 180"
          height="18"
        />
        <Skeleton
          variant="text"
          :width="type === 'result' ? 260 : 280"
        />
      </div>
      <Skeleton
        v-if="type !== 'result'"
        variant="rect"
        width="76"
        height="28"
      />
    </header>

    <div
      v-if="type === 'list'"
      class="ud-pro-skeleton__list"
    >
      <div
        v-for="row in rowCount"
        :key="row"
        class="ud-pro-skeleton__list-row"
      >
        <Skeleton
          v-if="avatar"
          variant="circle"
          :width="28"
          :height="28"
        />
        <div class="ud-pro-skeleton__list-main">
          <Skeleton
            variant="text"
            width="42%"
          />
          <Skeleton
            variant="text"
            width="78%"
          />
        </div>
        <Skeleton
          variant="rect"
          width="64"
          height="24"
        />
      </div>
    </div>

    <div
      v-else-if="type === 'descriptions'"
      class="ud-pro-skeleton__descriptions"
    >
      <div
        v-for="row in rowCount"
        :key="row"
        class="ud-pro-skeleton__desc-row"
      >
        <div
          v-for="column in columnCount"
          :key="column"
          class="ud-pro-skeleton__desc-item"
        >
          <Skeleton
            variant="text"
            width="36%"
          />
          <Skeleton
            variant="rect"
            height="16"
          />
        </div>
      </div>
    </div>

    <div
      v-else
      class="ud-pro-skeleton__result"
    >
      <Skeleton
        variant="circle"
        :width="64"
        :height="64"
      />
      <Skeleton
        variant="rect"
        width="180"
        height="22"
      />
      <Skeleton
        variant="text"
        width="280"
      />
      <div class="ud-pro-skeleton__result-actions">
        <Skeleton
          variant="rect"
          width="88"
          height="32"
        />
        <Skeleton
          variant="rect"
          width="88"
          height="32"
        />
      </div>
    </div>
  </section>
</template>
