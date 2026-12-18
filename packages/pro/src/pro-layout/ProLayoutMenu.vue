<script setup lang="ts">
import type { ProLayoutMenuItem } from './types'
import { Popover } from '@universe-ui/vue'
import { computed, ref } from 'vue'

defineOptions({ name: 'ProLayoutMenu' })

const props = withDefaults(defineProps<{
  items: ProLayoutMenuItem[]
  mode?: 'vertical' | 'horizontal'
  collapsed?: boolean
  selectedKey?: string
  openKeys?: string[]
  depth?: number
  onSelect: (item: ProLayoutMenuItem) => void
  onToggle: (key: string) => void
}>(), {
  mode: 'vertical',
  collapsed: false,
  selectedKey: '',
  openKeys: () => [],
  depth: 0,
})

const isCollapsed = computed(() => props.mode === 'vertical' && props.collapsed)
const usesPopover = computed(() => props.mode === 'horizontal' || isCollapsed.value)
const openedKey = ref('')

function selectFromPopover(item: ProLayoutMenuItem) {
  openedKey.value = ''
  props.onSelect(item)
}

function isOpen(key: string) {
  return props.openKeys.includes(key)
}

function containsSelected(item: ProLayoutMenuItem): boolean {
  if (item.key === props.selectedKey)
    return true
  return item.children?.some(containsSelected) ?? false
}
</script>

<template>
  <ul
    class="ud-pro-layout-menu"
    :class="[
      `ud-pro-layout-menu--${mode}`,
      {
        'ud-pro-layout-menu--collapsed': isCollapsed,
        'ud-pro-layout-menu--nested': depth > 0,
      },
    ]"
    :style="{ '--ud-pro-layout-menu-depth': String(depth) }"
    role="menu"
  >
    <li
      v-for="item in items"
      :key="item.key"
      class="ud-pro-layout-menu__item"
      :class="{
        'has-children': Boolean(item.children?.length),
        'is-open': isOpen(item.key),
        'is-disabled': item.disabled,
      }"
    >
      <Popover
        v-if="item.children?.length && usesPopover"
        trigger="click"
        :placement="mode === 'horizontal' ? 'bottom' : 'right'"
        :width="220"
        :open="openedKey === item.key"
        class="ud-pro-layout-menu__popover"
        @update:open="value => openedKey = value ? item.key : ''"
      >
        <button
          type="button"
          class="ud-pro-layout-menu__link"
          :class="{
            'is-active-branch': containsSelected(item),
          }"
          :disabled="item.disabled"
          :aria-label="item.label"
          :aria-haspopup="true"
          :title="isCollapsed ? item.label : undefined"
          role="menuitem"
        >
          <component
            :is="item.icon"
            v-if="item.icon"
            class="ud-pro-layout-menu__icon"
            aria-hidden="true"
          />
          <span
            v-else-if="isCollapsed"
            class="ud-pro-layout-menu__fallback"
            aria-hidden="true"
          >{{ item.label.slice(0, 1) }}</span>
          <span
            v-if="!isCollapsed"
            class="ud-pro-layout-menu__label"
          >{{ item.label }}</span>
          <span
            v-if="!isCollapsed"
            class="ud-pro-layout-menu__arrow"
            aria-hidden="true"
          />
        </button>
        <template #content>
          <div class="ud-pro-layout-menu__popup">
            <ProLayoutMenu
              :items="item.children"
              mode="vertical"
              :collapsed="false"
              :selected-key="selectedKey"
              :open-keys="openKeys"
              :depth="depth + 1"
              :on-select="selectFromPopover"
              :on-toggle="onToggle"
            />
          </div>
        </template>
      </Popover>

      <template v-else-if="item.children?.length">
        <button
          type="button"
          class="ud-pro-layout-menu__link"
          :class="{
            'is-active-branch': containsSelected(item),
            'is-open': isOpen(item.key),
          }"
          :disabled="item.disabled"
          :aria-label="item.label"
          :aria-expanded="isOpen(item.key)"
          role="menuitem"
          @click="onToggle(item.key)"
        >
          <component
            :is="item.icon"
            v-if="item.icon"
            class="ud-pro-layout-menu__icon"
            aria-hidden="true"
          />
          <span class="ud-pro-layout-menu__label">{{ item.label }}</span>
          <span
            class="ud-pro-layout-menu__arrow"
            aria-hidden="true"
          />
        </button>
        <ProLayoutMenu
          v-if="isOpen(item.key)"
          :items="item.children"
          mode="vertical"
          :collapsed="false"
          :selected-key="selectedKey"
          :open-keys="openKeys"
          :depth="depth + 1"
          :on-select="onSelect"
          :on-toggle="onToggle"
        />
      </template>

      <button
        v-else
        type="button"
        class="ud-pro-layout-menu__link"
        :class="{ 'is-selected': item.key === selectedKey }"
        :disabled="item.disabled"
        :aria-label="item.label"
        :aria-current="item.key === selectedKey ? 'page' : undefined"
        :title="isCollapsed ? item.label : undefined"
        role="menuitem"
        @click="onSelect(item)"
      >
        <component
          :is="item.icon"
          v-if="item.icon"
          class="ud-pro-layout-menu__icon"
          aria-hidden="true"
        />
        <span
          v-else-if="isCollapsed"
          class="ud-pro-layout-menu__fallback"
          aria-hidden="true"
        >{{ item.label.slice(0, 1) }}</span>
        <span
          v-if="!isCollapsed"
          class="ud-pro-layout-menu__label"
        >{{ item.label }}</span>
      </button>
    </li>
  </ul>
</template>
