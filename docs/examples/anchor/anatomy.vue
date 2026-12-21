<script setup lang="ts">
import type { AnchorItem } from '@universe-ui/vue'
import { Anchor } from '@universe-ui/vue'
import { ref } from 'vue'

const sections = [
  { key: 'anchor-anatomy-overview', label: '概览' },
  { key: 'anchor-anatomy-guide', label: '使用指南' },
  { key: 'anchor-anatomy-start', label: '快速开始' },
  { key: 'anchor-anatomy-faq', label: '常见问题' },
]

const items: AnchorItem[] = [
  { key: 'anchor-anatomy-overview', label: '概览' },
  {
    key: 'anchor-anatomy-guide',
    label: '使用指南',
    children: [
      { key: 'anchor-anatomy-start', label: '快速开始' },
    ],
  },
  { key: 'anchor-anatomy-faq', label: '常见问题' },
]

const scroller = ref<HTMLElement | null>(null)
const failed = ref(true)

function retry() {
  failed.value = false
}
</script>

<template>
  <div class="anchor-anatomy">
    <div class="anchor-anatomy__preview">
      <div
        ref="scroller"
        class="anchor-anatomy__content"
      >
        <section
          v-for="section in sections"
          :id="section.key"
          :key="section.key"
          class="anchor-anatomy__section"
        >
          <h3 class="anchor-anatomy__title">
            {{ section.label }}
          </h3>
          <p class="anchor-anatomy__text">
            模块名称对应页面区块的 id，选中项左侧显示定位线。
          </p>
        </section>
      </div>
      <div class="anchor-anatomy__side">
        <span class="anchor-anatomy__caption">
          纵向定位线与模块名称（children 子项缩进）
        </span>
        <Anchor
          :items="items"
          :container="scroller"
          :affix="false"
        />
      </div>
    </div>
    <div class="anchor-anatomy__states">
      <div class="anchor-anatomy__state">
        <span class="anchor-anatomy__caption">状态：加载中（Spin）</span>
        <Anchor
          :items="items"
          loading
          :affix="false"
        />
      </div>
      <div class="anchor-anatomy__state">
        <span class="anchor-anatomy__caption">状态：加载失败（展示重试操作）</span>
        <Anchor
          :items="items"
          :failed="failed"
          :affix="false"
          @retry="retry"
        />
      </div>
    </div>
  </div>
  <p class="anchor-anatomy__hint">
    组成要素：1. 纵向定位线（可选，marker 控制）；2. 模块名称（过长时省略）；3. 状态（加载中显示 Spin，加载失败展示重试）。
  </p>
</template>

<style scoped>
.anchor-anatomy {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  width: 100%;
}

.anchor-anatomy__preview {
  display: flex;
  flex: 1 1 360px;
  gap: 20px;
  min-width: 0;
  height: 240px;
}

.anchor-anatomy__content {
  flex: 1;
  min-width: 0;
  padding: 0 16px 160px;
  overflow-y: auto;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.anchor-anatomy__section {
  padding: 14px 0;
  border-bottom: 1px solid var(--ud-color-border-card);
}

.anchor-anatomy__section:last-child {
  border-bottom: 0;
}

.anchor-anatomy__title {
  margin: 0 0 6px;
  font-size: var(--ud-font-size-title-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-title-sm);
}

.anchor-anatomy__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.anchor-anatomy__side,
.anchor-anatomy__states {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 8px;
}

.anchor-anatomy__states {
  flex: 1 1 220px;
  gap: 24px;
}

.anchor-anatomy__state {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.anchor-anatomy :deep(.ud-anchor) {
  margin: 0;
}

.anchor-anatomy__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.anchor-anatomy__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
