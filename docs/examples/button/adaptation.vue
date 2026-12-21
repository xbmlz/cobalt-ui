<script setup lang="ts">
import { DropdownItem, MenuButton, SplitButton } from '@universe-ui/vue'
</script>

<template>
  <div class="button-adaptation-demo">
    <div class="ud-demo-row">
      <SplitButton
        text="保存"
        type="primary"
      >
        <template #menu>
          <DropdownItem command="save-as">
            另存为
          </DropdownItem>
          <DropdownItem command="export">
            导出
          </DropdownItem>
        </template>
      </SplitButton>
      <MenuButton
        type="secondary"
        text="更多操作"
      >
        <template #menu>
          <DropdownItem command="edit">
            编辑
          </DropdownItem>
          <DropdownItem command="copy">
            复制
          </DropdownItem>
          <DropdownItem
            command="archive"
            divided
          >
            归档
          </DropdownItem>
        </template>
      </MenuButton>
    </div>
    <p class="button-adaptation-demo__hint">
      文案较长或空间有限时，使用更多、分裂按钮或菜单按钮收纳次要操作。
    </p>
    <Button
      block
      type="secondary"
    >
      通栏按钮
    </Button>
  </div>
</template>

<style scoped>
.button-adaptation-demo {
  display: flex;
  width: 100%;
  max-width: 360px;
  flex-direction: column;
  gap: 12px;
}

.button-adaptation-demo__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}
</style>
