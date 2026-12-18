<script setup lang="ts">
import { ProCard } from '@universe-ui/pro'
import { Button, Tag } from '@universe-ui/vue'
</script>

<template>
  <div class="pro-card-cover-demo">
    <ProCard
      title="设计规范 2.0"
      subtitle="Design System · 2026"
      cover="/photos/photo-1.svg"
      avatar="/photos/photo-1.svg"
      hoverable
    >
      <template #extra>
        <Tag
          size="sm"
          color="blue"
        >
          精选
        </Tag>
      </template>
      <template #cover>
        <img
          src="/photos/photo-1.svg"
          alt="设计规范封面"
        >
      </template>
      <p class="pro-card-cover-demo__text">
        封面、头像、操作区和悬浮状态组合展示。
      </p>
      <template #footer>
        更新于 2026-12-18
      </template>
      <template #actions>
        <Button
          size="sm"
          type="primary"
        >
          查看文档
        </Button>
        <Button
          size="sm"
          type="text"
        >
          分享
        </Button>
      </template>
    </ProCard>

    <ProCard
      title="已选中的卡片"
      subtitle="selected + clickable"
      selected
      clickable
    >
      <p class="pro-card-cover-demo__text">
        选中态使用品牌色描边，点击事件可通过 click 事件监听。
      </p>
    </ProCard>
  </div>
</template>

<style scoped>
.pro-card-cover-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  align-items: start;
}

.pro-card-cover-demo :deep(.ud-card__cover img) {
  display: block;
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.pro-card-cover-demo__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
  line-height: 22px;
}
</style>
