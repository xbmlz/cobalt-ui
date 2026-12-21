<script setup lang="ts">
import type { DropdownPlacement } from '@universe-ui/vue'
import { Button, Dropdown, DropdownItem } from '@universe-ui/vue'
import { ref } from 'vue'

const placements: { placement: DropdownPlacement, label: string }[] = [
  { placement: 'bottom-start', label: '下方左对齐' },
  { placement: 'bottom-end', label: '下方右对齐' },
  { placement: 'top-start', label: '上方左对齐' },
  { placement: 'top-end', label: '上方右对齐' },
  { placement: 'right-start', label: '右侧起始' },
  { placement: 'left-start', label: '左侧起始' },
]

const last = ref('—')
</script>

<template>
  <div class="dropdown-placement">
    <div class="dropdown-placement__grid">
      <div
        v-for="item in placements"
        :key="item.placement"
        class="dropdown-placement__item"
      >
        <span class="dropdown-placement__label">{{ item.label }}</span>
        <Dropdown
          trigger="click"
          :placement="item.placement"
          @select="last = $event ?? '—'"
        >
          <Button type="secondary">
            {{ item.placement }}
          </Button>
          <template #menu>
            <DropdownItem command="edit">
              编辑
            </DropdownItem>
            <DropdownItem command="copy">
              复制
            </DropdownItem>
            <DropdownItem
              command="delete"
              danger
              divided
            >
              删除
            </DropdownItem>
          </template>
        </Dropdown>
      </div>
    </div>

    <div class="dropdown-placement__fixed">
      <span class="dropdown-placement__label">width="200" 固定菜单宽度</span>
      <Dropdown
        trigger="click"
        :width="200"
        placement="bottom-start"
        @select="last = $event ?? '—'"
      >
        <Button type="secondary">
          固定宽度菜单
        </Button>
        <template #menu>
          <DropdownItem command="rename">
            重命名
          </DropdownItem>
          <DropdownItem command="move">
            移动到文件夹
          </DropdownItem>
          <DropdownItem command="export">
            导出为 CSV
          </DropdownItem>
          <DropdownItem
            command="delete"
            danger
            divided
          >
            删除
          </DropdownItem>
        </template>
      </Dropdown>
    </div>

    <p class="dropdown-placement__hint">
      触发区与菜单间距 4px，距视口边缘保留 16px 安全边距；首选方位空间不足时会自动尝试其他方位。
      最近选择：{{ last }}
    </p>
  </div>
</template>

<style scoped>
.dropdown-placement {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

.dropdown-placement__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}

.dropdown-placement__item,
.dropdown-placement__fixed {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dropdown-placement__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.dropdown-placement__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
