<script setup lang="ts">
import type { AnchorItem } from '@universe-ui/vue'
import { Anchor } from '@universe-ui/vue'
import { ref } from 'vue'

const items: AnchorItem[] = [
  { key: 'anchor-marker-overview', label: '概览' },
  { key: 'anchor-marker-features', label: '功能特性' },
  { key: 'anchor-marker-summary', label: '总结' },
]

const content = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="anchor-marker">
    <div
      ref="content"
      class="anchor-marker__content"
    >
      <section
        v-for="item in items"
        :id="item.key"
        :key="item.key"
        class="anchor-marker__section"
      >
        <h3 class="anchor-marker__title">
          {{ item.label }}
        </h3>
        <p class="anchor-marker__text">
          滚动左侧内容观察选中项变化；右侧对比开启与关闭定位线的显示效果。
        </p>
      </section>
    </div>
    <div class="anchor-marker__nav">
      <div class="anchor-marker__item">
        <p class="anchor-marker__caption">
          marker 默认开启
        </p>
        <Anchor
          :items="items"
          :container="content"
          :affix="false"
        />
      </div>
      <div class="anchor-marker__item">
        <p class="anchor-marker__caption">
          marker="false"
        </p>
        <Anchor
          :items="items"
          :container="content"
          :marker="false"
          :affix="false"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.anchor-marker {
  display: flex;
  gap: 8px;
  width: 100%;
  height: 280px;
}

.anchor-marker__content {
  flex: 1;
  min-width: 0;
  padding: 0 20px 200px;
  overflow-y: auto;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.anchor-marker__section {
  padding: 18px 0;
  border-bottom: 1px solid var(--ud-color-border-card);
}

.anchor-marker__section:last-child {
  border-bottom: 0;
}

.anchor-marker__title {
  margin: 0 0 8px;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-title-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-title-sm);
}

.anchor-marker__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.anchor-marker__nav {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: 16px;
}

.anchor-marker__item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.anchor-marker__item :deep(.ud-anchor) {
  margin: 0;
}

.anchor-marker__caption {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
