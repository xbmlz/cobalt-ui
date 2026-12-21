<script setup lang="ts">
import type { AnchorItem } from '@universe-ui/vue'
import { Anchor } from '@universe-ui/vue'
import { ref } from 'vue'

const items: AnchorItem[] = [
  { key: 'anchor-a11y-overview', label: '概览' },
  { key: 'anchor-a11y-usage', label: '使用方式' },
  { key: 'anchor-a11y-api', label: 'API' },
]

const scroller = ref<HTMLElement | null>(null)
const failed = ref(true)

function retry() {
  failed.value = false
}
</script>

<template>
  <div class="anchor-a11y">
    <div
      ref="scroller"
      class="anchor-a11y__content"
    >
      <section
        v-for="item in items"
        :id="item.key"
        :key="item.key"
        class="anchor-a11y__section"
      >
        <h3 class="anchor-a11y__title">
          {{ item.label }}
        </h3>
        <p class="anchor-a11y__text">
          使用 Tab 聚焦每个模块按钮，按 Enter 或 Space 跳转到对应区块。
        </p>
      </section>
    </div>
    <div class="anchor-a11y__side">
      <div class="anchor-a11y__item">
        <span class="anchor-a11y__caption">
          nav + button 结构，当前项标记 aria-current
        </span>
        <Anchor
          :items="items"
          :container="scroller"
          :affix="false"
          aria-label="本页目录"
        />
      </div>
      <div class="anchor-a11y__item">
        <span class="anchor-a11y__caption">
          加载失败区域 role="alert"，重试按钮可键盘操作
        </span>
        <Anchor
          :items="items"
          :failed="failed"
          :affix="false"
          @retry="retry"
        />
      </div>
    </div>
  </div>
  <p class="anchor-a11y__hint">
    锚点使用 nav 与按钮结构，当前项通过 aria-current 标记；Tab 键依次聚焦模块按钮，Enter / Space 触发跳转。
    加载失败区域使用 role="alert"，按 Tab 聚焦 Retry 按钮后按 Enter / Space 重试。
  </p>
</template>

<style scoped>
.anchor-a11y {
  display: flex;
  gap: 24px;
  height: 240px;
}

.anchor-a11y__content {
  flex: 1;
  min-width: 0;
  padding: 0 20px 180px;
  overflow-y: auto;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.anchor-a11y__section {
  padding: 16px 0;
  border-bottom: 1px solid var(--ud-color-border-card);
}

.anchor-a11y__section:last-child {
  border-bottom: 0;
}

.anchor-a11y__title {
  margin: 0 0 6px;
  font-size: var(--ud-font-size-title-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-title-sm);
}

.anchor-a11y__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.anchor-a11y__side {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 20px;
}

.anchor-a11y__item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.anchor-a11y :deep(.ud-anchor) {
  margin: 0;
}

.anchor-a11y__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.anchor-a11y__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
