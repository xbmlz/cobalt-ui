<script setup lang="ts">
import type { AnchorItem } from '@universe-ui/vue'
import { Anchor } from '@universe-ui/vue'
import { ref } from 'vue'

const items: AnchorItem[] = [
  {
    key: 'anchor-hierarchy-guide',
    label: '使用指南',
    children: [
      { key: 'anchor-hierarchy-start', label: '快速开始' },
      { key: 'anchor-hierarchy-config', label: '配置选项' },
    ],
  },
  {
    key: 'anchor-hierarchy-reference',
    label: '接口参考',
    children: [
      { key: 'anchor-hierarchy-attrs', label: '属性' },
      { key: 'anchor-hierarchy-events', label: '事件' },
    ],
  },
]

const sections = [
  { key: 'anchor-hierarchy-guide', label: '使用指南' },
  { key: 'anchor-hierarchy-start', label: '快速开始' },
  { key: 'anchor-hierarchy-config', label: '配置选项' },
  { key: 'anchor-hierarchy-reference', label: '接口参考' },
  { key: 'anchor-hierarchy-attrs', label: '属性' },
  { key: 'anchor-hierarchy-events', label: '事件' },
]

const content = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="anchor-hierarchy">
    <div
      ref="content"
      class="anchor-hierarchy__content"
    >
      <section
        v-for="(section, index) in sections"
        :id="section.key"
        :key="section.key"
        class="anchor-hierarchy__section"
      >
        <h3 class="anchor-hierarchy__title">
          {{ index + 1 }}. {{ section.label }}
        </h3>
        <p class="anchor-hierarchy__text">
          「{{ section.label }}」的示例正文。子项在锚点中相对父项缩进展示，
          点击父项跳转到父级模块。
        </p>
      </section>
    </div>
    <Anchor
      class="anchor-hierarchy__nav"
      :items="items"
      :container="content"
      :affix="false"
    />
  </div>
</template>

<style scoped>
.anchor-hierarchy {
  display: flex;
  gap: 8px;
  width: 100%;
  height: 320px;
}

.anchor-hierarchy__content {
  flex: 1;
  min-width: 0;
  padding: 0 20px 220px;
  overflow-y: auto;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.anchor-hierarchy__section {
  padding: 18px 0;
  border-bottom: 1px solid var(--ud-color-border-card);
}

.anchor-hierarchy__section:last-child {
  border-bottom: 0;
}

.anchor-hierarchy__title {
  margin: 0 0 8px;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-title-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-title-sm);
}

.anchor-hierarchy__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.anchor-hierarchy__nav {
  margin: 0;
}
</style>
