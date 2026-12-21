<script setup lang="ts">
import { Button, Dropdown, DropdownItem } from '@universe-ui/vue'
import { ref } from 'vue'

const last = ref('—')
</script>

<template>
  <div class="dropdown-anatomy">
    <Dropdown @select="last = $event ?? '—'">
      <Button type="secondary">
        更多操作
      </Button>
      <template #menu>
        <DropdownItem command="new">
          新建任务
        </DropdownItem>
        <DropdownItem command="copy">
          复制链接
        </DropdownItem>
        <DropdownItem
          command="export"
          hint="PDF / PNG"
        >
          导出为
          <template #submenu>
            <DropdownItem command="export-pdf">
              PDF 文档
            </DropdownItem>
            <DropdownItem command="export-png">
              PNG 图片
            </DropdownItem>
          </template>
        </DropdownItem>
        <DropdownItem
          command="delete"
          divided
          danger
        >
          删除
        </DropdownItem>
      </template>
    </Dropdown>
    <p class="dropdown-anatomy__hint">
      触发区域 → 菜单内容 → 父级菜单项（含下级箭头）→ 子级菜单项；容器使用圆角与阴影。最近选择：{{ last }}
    </p>
  </div>
</template>

<style scoped>
.dropdown-anatomy {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
}

.dropdown-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
