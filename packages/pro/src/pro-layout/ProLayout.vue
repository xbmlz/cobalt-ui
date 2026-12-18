<script setup lang="ts">
import type { ProLayoutBreadcrumbItem, ProLayoutMenuItem, ProLayoutMode } from './types'
import { computed, ref, useSlots, watch } from 'vue'
import ProLayoutMenu from './ProLayoutMenu.vue'

const props = withDefaults(defineProps<{
  menuItems?: ProLayoutMenuItem[]
  title?: string
  subtitle?: string
  logo?: string
  layout?: ProLayoutMode
  sider?: boolean
  header?: boolean
  footer?: boolean
  showCollapse?: boolean
  fixedHeader?: boolean
  fixedSider?: boolean
  siderWidth?: number | string
  collapsedWidth?: number | string
  defaultOpenKeys?: string[]
  breadcrumb?: ProLayoutBreadcrumbItem[]
  showBreadcrumb?: boolean
}>(), {
  menuItems: () => [],
  layout: 'side',
  sider: true,
  header: true,
  footer: false,
  showCollapse: true,
  fixedHeader: false,
  fixedSider: false,
  siderWidth: 220,
  collapsedWidth: 64,
  defaultOpenKeys: () => [],
  showBreadcrumb: true,
})

const emit = defineEmits<{
  menuClick: [key: string, item: ProLayoutMenuItem]
  collapse: [collapsed: boolean]
}>()

const collapsed = defineModel<boolean>('collapsed', { default: false })
const selectedKey = defineModel<string>('selectedKey', { default: '' })
const slots = useSlots()

function sizeOf(value: number | string) {
  return typeof value === 'number'
    ? `${value}px`
    : value
}

const rootStyle = computed<Record<string, string>>(() => ({
  '--ud-pro-layout-sider-width': sizeOf(props.siderWidth),
  '--ud-pro-layout-collapsed-width': sizeOf(props.collapsedWidth),
}))

const showSider = computed(() => props.sider && props.layout === 'side')
const hasBrand = computed(() => Boolean(props.logo || props.title || slots.logo || slots.title))

function findTrail(
  items: ProLayoutMenuItem[],
  key: string,
  trail: ProLayoutMenuItem[] = [],
): ProLayoutMenuItem[] | undefined {
  for (const item of items) {
    const next = [...trail, item]
    if (item.key === key)
      return next
    if (item.children?.length) {
      const found = findTrail(item.children, key, next)
      if (found)
        return found
    }
  }
}

const selectedTrail = computed(() => findTrail(props.menuItems, selectedKey.value) ?? [])
const openKeys = ref<string[]>([...props.defaultOpenKeys])

watch(selectedTrail, (trail) => {
  const parents = trail.slice(0, -1).map(item => item.key)
  const missing = parents.filter(key => !openKeys.value.includes(key))
  if (missing.length) {
    openKeys.value = [
      ...openKeys.value,
      ...missing,
    ]
  }
}, { immediate: true })

const breadcrumbItems = computed<ProLayoutBreadcrumbItem[]>(() => {
  if (!props.showBreadcrumb)
    return []
  if (props.breadcrumb)
    return props.breadcrumb
  return selectedTrail.value.map(item => ({
    key: item.key,
    title: item.label,
  }))
})

function toggleOpen(key: string) {
  openKeys.value = openKeys.value.includes(key)
    ? openKeys.value.filter(item => item !== key)
    : [...openKeys.value, key]
}

function selectMenuItem(item: ProLayoutMenuItem) {
  if (item.disabled)
    return
  selectedKey.value = item.key
  emit('menuClick', item.key, item)
}

function toggleCollapsed() {
  if (!props.showCollapse)
    return
  collapsed.value = !collapsed.value
  emit('collapse', collapsed.value)
}

defineExpose({
  collapsed,
  selectedKey,
  toggleCollapsed,
})
</script>

<template>
  <section
    class="ud-pro-layout"
    :class="[
      `ud-pro-layout--${layout}`,
      {
        'ud-pro-layout--collapsed': collapsed && layout === 'side',
        'ud-pro-layout--fixed-header': fixedHeader,
        'ud-pro-layout--fixed-sider': fixedSider,
      },
    ]"
    :style="rootStyle"
  >
    <aside
      v-if="showSider"
      class="ud-pro-layout__sider"
    >
      <div
        v-if="hasBrand"
        class="ud-pro-layout__brand"
      >
        <slot
          name="logo"
          :collapsed="collapsed"
        >
          <img
            v-if="logo"
            class="ud-pro-layout__logo"
            :src="logo"
            alt=""
          >
          <span
            v-else-if="title"
            class="ud-pro-layout__brand-mark"
            aria-hidden="true"
          >{{ title.slice(0, 1) }}</span>
        </slot>
        <div
          v-if="!collapsed"
          class="ud-pro-layout__brand-text"
        >
          <slot
            name="title"
            :collapsed="collapsed"
          >
            <span
              v-if="title"
              class="ud-pro-layout__title"
            >{{ title }}</span>
            <span
              v-if="subtitle"
              class="ud-pro-layout__subtitle"
            >{{ subtitle }}</span>
          </slot>
        </div>
      </div>

      <nav
        v-if="menuItems.length"
        class="ud-pro-layout__menu"
        aria-label="主导航"
      >
        <ProLayoutMenu
          :items="menuItems"
          mode="vertical"
          :collapsed="collapsed"
          :selected-key="selectedKey"
          :open-keys="openKeys"
          :on-select="selectMenuItem"
          :on-toggle="toggleOpen"
        />
      </nav>

      <div
        v-if="slots['sider-footer']"
        class="ud-pro-layout__sider-footer"
      >
        <slot
          name="sider-footer"
          :collapsed="collapsed"
        />
      </div>
    </aside>

    <div class="ud-pro-layout__main">
      <header
        v-if="header && layout === 'side'"
        class="ud-pro-layout__header ud-pro-layout__header--main"
      >
        <div class="ud-pro-layout__header-left">
          <button
            v-if="showSider && showCollapse"
            type="button"
            class="ud-pro-layout__collapse"
            :aria-label="collapsed ? '展开侧边栏' : '收起侧边栏'"
            :aria-expanded="!collapsed"
            @click="toggleCollapsed"
          >
            <span
              class="ud-pro-layout__burger"
              aria-hidden="true"
            >
              <span class="ud-pro-layout__burger-line" />
              <span class="ud-pro-layout__burger-line" />
              <span class="ud-pro-layout__burger-line" />
            </span>
          </button>
          <nav
            v-if="breadcrumbItems.length"
            class="ud-pro-layout__breadcrumb"
            aria-label="面包屑"
          >
            <ol>
              <li
                v-for="(crumb, index) in breadcrumbItems"
                :key="crumb.key ?? index"
              >
                <a
                  v-if="crumb.href"
                  :href="crumb.href"
                >{{ crumb.title }}</a>
                <span
                  v-else
                  :aria-current="index === breadcrumbItems.length - 1 ? 'page' : undefined"
                >{{ crumb.title }}</span>
                <span
                  v-if="index < breadcrumbItems.length - 1"
                  class="ud-pro-layout__crumb-separator"
                  aria-hidden="true"
                >/</span>
              </li>
            </ol>
          </nav>
        </div>
        <div
          v-if="slots['header-extra']"
          class="ud-pro-layout__header-extra"
        >
          <slot name="header-extra" />
        </div>
      </header>

      <header
        v-if="header && layout === 'top'"
        class="ud-pro-layout__header ud-pro-layout__header--top"
      >
        <div
          v-if="hasBrand"
          class="ud-pro-layout__brand"
        >
          <slot
            name="logo"
            :collapsed="false"
          >
            <img
              v-if="logo"
              class="ud-pro-layout__logo"
              :src="logo"
              alt=""
            >
            <span
              v-else-if="title"
              class="ud-pro-layout__brand-mark"
              aria-hidden="true"
            >{{ title.slice(0, 1) }}</span>
          </slot>
          <div class="ud-pro-layout__brand-text">
            <slot
              name="title"
              :collapsed="false"
            >
              <span
                v-if="title"
                class="ud-pro-layout__title"
              >{{ title }}</span>
              <span
                v-if="subtitle"
                class="ud-pro-layout__subtitle"
              >{{ subtitle }}</span>
            </slot>
          </div>
        </div>
        <nav
          v-if="menuItems.length"
          class="ud-pro-layout__menu ud-pro-layout__menu--top"
          aria-label="主导航"
        >
          <ProLayoutMenu
            :items="menuItems"
            mode="horizontal"
            :collapsed="false"
            :selected-key="selectedKey"
            :open-keys="openKeys"
            :on-select="selectMenuItem"
            :on-toggle="toggleOpen"
          />
        </nav>
        <div
          v-if="slots['header-extra']"
          class="ud-pro-layout__header-extra"
        >
          <slot name="header-extra" />
        </div>
      </header>

      <nav
        v-if="layout === 'top' && breadcrumbItems.length"
        class="ud-pro-layout__breadcrumb ud-pro-layout__breadcrumb--top"
        aria-label="面包屑"
      >
        <ol>
          <li
            v-for="(crumb, index) in breadcrumbItems"
            :key="crumb.key ?? index"
          >
            <a
              v-if="crumb.href"
              :href="crumb.href"
            >{{ crumb.title }}</a>
            <span
              v-else
              :aria-current="index === breadcrumbItems.length - 1 ? 'page' : undefined"
            >{{ crumb.title }}</span>
            <span
              v-if="index < breadcrumbItems.length - 1"
              class="ud-pro-layout__crumb-separator"
              aria-hidden="true"
            >/</span>
          </li>
        </ol>
      </nav>

      <main class="ud-pro-layout__content">
        <slot />
      </main>
      <footer
        v-if="footer"
        class="ud-pro-layout__footer"
      >
        <slot name="footer" />
      </footer>
    </div>
  </section>
</template>
