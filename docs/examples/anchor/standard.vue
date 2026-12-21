<script setup lang="ts">
import type { AnchorItem } from '@universe-ui/vue'
import { Anchor } from '@universe-ui/vue'
import { ref } from 'vue'

const items: AnchorItem[] = [
  { key: 'anchor-standard-intro', label: '官网简介' },
  { key: 'anchor-standard-product', label: '产品说明' },
  { key: 'anchor-standard-contact', label: '联系我们' },
]

const content = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="anchor-standard">
    <div
      ref="content"
      class="anchor-standard__content"
    >
      <section
        v-for="(item, index) in items"
        :id="item.key"
        :key="item.key"
        class="anchor-standard__section"
      >
        <h3 class="anchor-standard__title">
          {{ index + 1 }}. {{ item.label }}
        </h3>
        <p class="anchor-standard__text">
          这是「{{ item.label }}」模块的示例正文。各模块平级时使用标准锚点，
          点击右侧条目即可在当前容器内跳转。
        </p>
      </section>
    </div>
    <Anchor
      class="anchor-standard__nav"
      :items="items"
      :container="content"
      :affix="false"
    />
  </div>
</template>

<style scoped>
.anchor-standard {
  display: flex;
  gap: 8px;
  width: 100%;
  height: 300px;
}

.anchor-standard__content {
  flex: 1;
  min-width: 0;
  padding: 0 20px 220px;
  overflow-y: auto;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.anchor-standard__section {
  padding: 18px 0;
  border-bottom: 1px solid var(--ud-color-border-card);
}

.anchor-standard__section:last-child {
  border-bottom: 0;
}

.anchor-standard__title {
  margin: 0 0 8px;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-title-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-title-sm);
}

.anchor-standard__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.anchor-standard__nav {
  margin: 0;
}
</style>
