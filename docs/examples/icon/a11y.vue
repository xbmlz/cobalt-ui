<script setup lang="ts">
import { Check, Search } from '@icon-park/vue-next'
import { Button, Tag, Tooltip } from '@universe-ui/vue'
</script>

<template>
  <div class="icon-a11y">
    <div class="icon-a11y__row">
      <span class="icon-a11y__item">
        <Search
          :size="16"
          fill="currentColor"
          aria-hidden="true"
        />
        搜索
      </span>
      <Tooltip content="搜索">
        <Button
          type="secondary"
          icon-only
          :icon="Search"
          aria-label="搜索"
        />
      </Tooltip>
      <Tag
        :icon="Check"
        color="green"
      >
        已完成
      </Tag>
    </div>
    <p class="icon-a11y__hint">
      装饰图标不额外提供文字并设置 aria-hidden；图标按钮必须提供 aria-label，Tooltip 仅作为补充提示；状态同时提供图标与文字。
    </p>
  </div>
</template>

<style scoped>
.icon-a11y {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.icon-a11y__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.icon-a11y__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.icon-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
