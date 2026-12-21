<script setup lang="ts">
import type { AvatarColor } from '@universe-ui/vue'
import { Avatar } from '@universe-ui/vue'

const people: { name: string, role: string, color: AvatarColor }[] = [
  { name: '林七七', role: '产品设计', color: 'blue' },
  { name: '王芳', role: '前端开发', color: 'purple' },
  { name: '陈晨', role: '测试工程', color: 'turquoise' },
]
</script>

<template>
  <div class="avatar-usage">
    <div
      v-for="person in people"
      :key="person.name"
      class="avatar-usage__item"
    >
      <Avatar
        :name="person.name"
        :color="person.color"
        :size="32"
      />
      <div class="avatar-usage__meta">
        <span class="avatar-usage__name">{{ person.name }}</span>
        <span class="avatar-usage__role">{{ person.role }}</span>
      </div>
    </div>
  </div>
  <p class="avatar-usage__hint">
    人物头像默认圆形，通过合适尺寸与清晰内容帮助快速识别；同一页面头像尺寸建议不超过 3 种。
  </p>
</template>

<style scoped>
.avatar-usage {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
}

.avatar-usage__item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.avatar-usage__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.avatar-usage__name {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.avatar-usage__role {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.avatar-usage__hint {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
