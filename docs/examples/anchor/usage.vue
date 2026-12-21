<script setup lang="ts">
import type { AnchorItem } from '@universe-ui/vue'
import { Anchor } from '@universe-ui/vue'
import { ref } from 'vue'

const items: AnchorItem[] = [
  { key: 'anchor-usage-overview', label: '项目概览' },
  { key: 'anchor-usage-progress', label: '当前进展' },
  { key: 'anchor-usage-members', label: '成员分工' },
  { key: 'anchor-usage-risks', label: '风险与计划' },
]

const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="anchor-usage">
    <div
      ref="scroller"
      class="anchor-usage__content"
    >
      <section
        v-for="(item, index) in items"
        :id="item.key"
        :key="item.key"
        class="anchor-usage__section"
      >
        <h3 class="anchor-usage__title">
          {{ index + 1 }}. {{ item.label }}
        </h3>
        <p class="anchor-usage__text">
          同一页面的纵向信息超出一屏时，用锚点快速定位到「{{ item.label }}」模块。
        </p>
        <p class="anchor-usage__text">
          锚点只做页内导航，不承载全局导航；全局导航请使用 NavigationMenu 或左侧菜单。
        </p>
      </section>
    </div>
    <Anchor
      :items="items"
      :container="scroller"
      :affix="false"
    />
  </div>
  <p class="anchor-usage__hint">
    锚点仅用于页内定位；同级内容切换用 Tabs，全局导航用 NavigationMenu。
  </p>
</template>

<style scoped>
.anchor-usage {
  display: flex;
  gap: 24px;
  height: 280px;
}

.anchor-usage__content {
  flex: 1;
  min-width: 0;
  padding: 0 20px 220px;
  overflow-y: auto;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.anchor-usage__section {
  padding: 18px 0;
  border-bottom: 1px solid var(--ud-color-border-card);
}

.anchor-usage__section:last-child {
  border-bottom: 0;
}

.anchor-usage__title {
  margin: 0 0 8px;
  font-size: var(--ud-font-size-title-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-title-sm);
}

.anchor-usage__text {
  margin: 0 0 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.anchor-usage__text:last-child {
  margin-bottom: 0;
}

.anchor-usage :deep(.ud-anchor) {
  flex: none;
  margin: 0;
}

.anchor-usage__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
