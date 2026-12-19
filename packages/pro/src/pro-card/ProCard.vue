<script setup lang="ts">
import type { CardRadius, CardShadow, CardSurface } from '@universe-ui/vue'
import type { ProCardTab } from './types'
import { Card, Skeleton } from '@universe-ui/vue'
import { computed, useSlots } from 'vue'

const props = withDefaults(defineProps<{
  title?: string
  subtitle?: string
  cover?: string
  avatar?: string
  loading?: boolean
  bordered?: boolean
  shadow?: CardShadow
  radius?: CardRadius
  surface?: CardSurface
  padding?: number | string
  hoverable?: boolean
  clickable?: boolean
  selected?: boolean
  draggable?: boolean
  dragging?: boolean
  collapsible?: boolean
  tabs?: ProCardTab[]
}>(), {
  loading: false,
  bordered: true,
  shadow: 'none',
  radius: 'm',
  surface: 'white',
  padding: 12,
  hoverable: false,
  clickable: false,
  selected: false,
  draggable: false,
  dragging: false,
  collapsible: false,
  tabs: () => [],
})

const emit = defineEmits<{
  click: [event: MouseEvent]
  dragstart: [event: DragEvent]
  dragend: [event: DragEvent]
  collapse: [collapsed: boolean]
  tabChange: [key: string, tab: ProCardTab]
}>()

const collapsed = defineModel<boolean>('collapsed', { default: false })
const activeTab = defineModel<string>('activeTab', { default: '' })
const slots = useSlots()

const hasHeader = computed(() => Boolean(
  props.title
  || props.subtitle
  || props.avatar
  || props.collapsible
  || props.tabs.length
  || slots.title
  || slots.subtitle
  || slots.avatar
  || slots.extra,
))

const resolvedTab = computed(() => {
  const active = props.tabs.find(tab => tab.key === activeTab.value && !tab.disabled)
  if (active)
    return active.key
  return props.tabs.find(tab => !tab.disabled)?.key ?? ''
})

const activeTabItem = computed(() => props.tabs.find(tab => tab.key === resolvedTab.value))

function toggleCollapsed() {
  if (!props.collapsible)
    return
  collapsed.value = !collapsed.value
  emit('collapse', collapsed.value)
}

function selectTab(tab: ProCardTab) {
  if (tab.disabled)
    return
  activeTab.value = tab.key
  emit('tabChange', tab.key, tab)
}
</script>

<template>
  <Card
    class="ud-pro-card"
    :class="{
      'ud-pro-card--collapsed': collapsed,
      'ud-pro-card--loading': loading,
    }"
    :shadow="shadow"
    :border="bordered"
    :radius="radius"
    :padding="padding"
    :surface="surface"
    :hoverable="hoverable"
    :clickable="clickable"
    :selected="selected"
    :draggable="draggable"
    :dragging="dragging"
    :aria-busy="loading || undefined"
    @click="event => emit('click', event)"
    @dragstart="event => emit('dragstart', event)"
    @dragend="event => emit('dragend', event)"
  >
    <template
      v-if="slots.cover || cover"
      #cover
    >
      <slot name="cover">
        <img
          :src="cover"
          alt=""
        >
      </slot>
    </template>

    <template
      v-if="hasHeader"
      #header
    >
      <div class="ud-pro-card__header">
        <div
          v-if="title || subtitle || avatar || collapsible || $slots.title || $slots.subtitle || $slots.avatar || $slots.extra"
          class="ud-pro-card__heading"
        >
          <div
            v-if="$slots.avatar || avatar"
            class="ud-pro-card__avatar"
          >
            <slot name="avatar">
              <img
                :src="avatar"
                alt=""
              >
            </slot>
          </div>
          <div
            v-if="title || subtitle || $slots.title || $slots.subtitle"
            class="ud-pro-card__titles"
          >
            <div
              v-if="title || $slots.title"
              class="ud-pro-card__title"
            >
              <slot name="title">
                {{ title }}
              </slot>
            </div>
            <div
              v-if="subtitle || $slots.subtitle"
              class="ud-pro-card__subtitle"
            >
              <slot name="subtitle">
                {{ subtitle }}
              </slot>
            </div>
          </div>
          <div
            v-if="$slots.extra"
            class="ud-pro-card__extra"
          >
            <slot name="extra" />
          </div>
          <button
            v-if="collapsible"
            type="button"
            class="ud-pro-card__collapse"
            :aria-label="collapsed ? '展开卡片' : '收起卡片'"
            :aria-expanded="!collapsed"
            @click.stop="toggleCollapsed"
          >
            <span
              class="ud-pro-card__chevron"
              :class="{ 'is-collapsed': collapsed }"
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          v-if="tabs.length"
          class="ud-pro-card__tabs"
          role="tablist"
        >
          <button
            v-for="tab in tabs"
            :key="tab.key"
            type="button"
            role="tab"
            class="ud-pro-card__tab"
            :class="{ 'is-active': resolvedTab === tab.key }"
            :disabled="tab.disabled"
            :aria-selected="resolvedTab === tab.key"
            @click.stop="selectTab(tab)"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </template>

    <div
      v-if="loading"
      class="ud-pro-card__skeleton"
    >
      <Skeleton
        variant="text"
        :rows="3"
      />
    </div>
    <template v-else>
      <slot
        v-if="tabs.length"
        :name="`tab-${resolvedTab}`"
        :tab="activeTabItem"
      >
        <slot />
      </slot>
      <slot v-else />
    </template>

    <template
      v-if="$slots.footer"
      #footer
    >
      <slot name="footer" />
    </template>
    <template
      v-if="$slots.actions"
      #actions
    >
      <slot name="actions" />
    </template>
  </Card>
</template>
