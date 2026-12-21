<script setup lang="ts">
import type { BreadcrumbItem } from '@universe-ui/vue'
import { Breadcrumb } from '@universe-ui/vue'

const full: BreadcrumbItem[] = [
  { label: '首页', href: '#' },
  { label: '项目', href: '#' },
  { label: '设计系统' },
]

const overflowItems: BreadcrumbItem[] = [
  { label: '飞书', href: '#' },
  { label: '工作台', href: '#' },
  { label: '审批中心', href: '#' },
  { label: '我的申请', href: '#' },
  { label: '差旅报销单详情' },
]

const longItem: BreadcrumbItem[] = [
  { label: '首页', href: '#' },
  { label: '这是一个超过十个中文字符的层级名称用于展示省略' },
]
</script>

<template>
  <div class="breadcrumb-anatomy">
    <div class="breadcrumb-anatomy__item">
      <span class="breadcrumb-anatomy__caption">
        文本 + 分割符（16px 图标，与文本间距 4px）
      </span>
      <Breadcrumb :items="full" />
    </div>
    <div class="breadcrumb-anatomy__item">
      <span class="breadcrumb-anatomy__caption">
        省略符「…」+ 背景托盘：路径超长时隐藏中间层级，悬停「…」查看
      </span>
      <div class="breadcrumb-anatomy__narrow">
        <Breadcrumb :items="overflowItems" />
      </div>
    </div>
    <div class="breadcrumb-anatomy__item">
      <span class="breadcrumb-anatomy__caption">
        单层级超长时省略，悬停气泡展示完整文案
      </span>
      <div class="breadcrumb-anatomy__narrow">
        <Breadcrumb :items="longItem" />
      </div>
    </div>
  </div>
  <p class="breadcrumb-anatomy__hint">
    背景托盘承载被隐藏的层级，与主条间距 8px、左右内边距 12px；托盘内仍超长时可折行。
  </p>
</template>

<style scoped>
.breadcrumb-anatomy {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

.breadcrumb-anatomy__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.breadcrumb-anatomy__narrow {
  max-width: 280px;
}

.breadcrumb-anatomy__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.breadcrumb-anatomy__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
