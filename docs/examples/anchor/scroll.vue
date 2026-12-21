<script setup lang="ts">
import type { AnchorItem } from '@universe-ui/vue'
import { Anchor } from '@universe-ui/vue'

const items: AnchorItem[] = [
  { key: 'anchor-scroll-start', label: '快速开始' },
  { key: 'anchor-scroll-guide', label: '使用指南' },
  { key: 'anchor-scroll-config', label: '配置与选项' },
  { key: 'anchor-scroll-long', label: '标题过长时在锚点宽度内省略展示' },
  { key: 'anchor-scroll-faq', label: '常见问题' },
]
</script>

<template>
  <div class="anchor-scroll">
    <div
      id="anchor-scroll-demo"
      class="anchor-scroll__content"
    >
      <section
        v-for="(item, index) in items"
        :id="item.key"
        :key="item.key"
        class="anchor-scroll__section"
      >
        <h3 class="anchor-scroll__title">
          {{ index + 1 }}. {{ item.label }}
        </h3>
        <p class="anchor-scroll__text">
          通过 container 选择器监听该容器滚动；offset 用于补偿固定头部高度，
          选中项为顶部已越过偏移量的最后一个模块。
        </p>
      </section>
    </div>
    <Anchor
      class="anchor-scroll__nav"
      :items="items"
      container="#anchor-scroll-demo"
      :offset="12"
      :affix="false"
    />
  </div>
</template>

<style scoped>
.anchor-scroll {
  display: flex;
  gap: 8px;
  width: 100%;
  height: 300px;
}

.anchor-scroll__content {
  flex: 1;
  min-width: 0;
  padding: 0 20px 220px;
  overflow-y: auto;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.anchor-scroll__section {
  padding: 18px 0;
  border-bottom: 1px solid var(--ud-color-border-card);
}

.anchor-scroll__section:last-child {
  border-bottom: 0;
}

.anchor-scroll__title {
  margin: 0 0 8px;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-title-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-title-sm);
}

.anchor-scroll__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.anchor-scroll__nav {
  margin: 0;
}
</style>
