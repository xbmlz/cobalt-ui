<script setup lang="ts">
import { Copy, Plus, Search, SettingTwo, Share } from '@icon-park/vue-next'
import { Badge, Button, DropdownItem, MenuButton, Tag } from '@universe-ui/vue'
</script>

<template>
  <div class="icon-components">
    <div class="icon-components__row">
      <Button
        type="primary"
        :icon="Plus"
      >
        新建
      </Button>
      <Button
        type="secondary"
        :icon="Search"
        icon-position="right"
      >
        搜索
      </Button>
      <Button
        type="secondary"
        icon-only
        :icon="SettingTwo"
        aria-label="设置"
      />
    </div>

    <div class="icon-components__row">
      <MenuButton
        type="secondary"
        text="更多"
        :icon="Share"
      >
        <template #menu>
          <DropdownItem command="copy">
            复制链接
          </DropdownItem>
          <DropdownItem command="share">
            分享给成员
          </DropdownItem>
        </template>
      </MenuButton>
      <Tag
        :icon="Copy"
        color="blue"
      >
        已复制
      </Tag>
      <Badge
        :icon="SettingTwo"
        color="blue"
      >
        <span class="icon-components__target">设置</span>
      </Badge>
    </div>

    <p class="icon-components__hint">
      Button、MenuButton、Tag、Badge 通过 icon 属性接收 IconPark 图标组件；图标按钮需提供 aria-label。
    </p>
  </div>
</template>

<style scoped>
.icon-components {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.icon-components__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.icon-components__target {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--ud-color-border);
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.icon-components__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
