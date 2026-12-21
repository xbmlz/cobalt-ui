<script setup lang="ts">
import type { CommandPaletteItem } from '@universe-ui/vue'
import { Copy, Delete, Search, SettingTwo, Share } from '@icon-park/vue-next'
import { Button, CommandPalette } from '@universe-ui/vue'
import { ref } from 'vue'

const open = ref(false)
const lastAction = ref('—')
const closeCount = ref(0)

const items: CommandPaletteItem[] = [
  { key: 'archive', label: '归档项目', description: '当前项目不支持归档', group: '文件', disabled: true },
  { key: 'search', label: '搜索文档', description: '打开全站搜索', icon: Search, shortcut: '⌘K', group: '文件' },
  { key: 'copy', label: '复制链接', description: '复制当前页面地址', icon: Copy, shortcut: '⌘C', group: '文件' },
  { key: 'share', label: '分享给成员', description: '邀请成员协作', icon: Share, group: '协作' },
  { key: 'settings', label: '打开设置', description: '调整个人偏好', icon: SettingTwo, group: '设置' },
  { key: 'delete', label: '删除文件', description: '移入回收站', group: '设置', disabled: true },
]

function onSelect(item: CommandPaletteItem) {
  lastAction.value = item.label
}

function onClose() {
  closeCount.value += 1
}
</script>

<template>
  <div class="palette-keyboard">
    <div class="ud-demo-row">
      <Button @click="open = true">
        打开命令面板
      </Button>
      <span class="palette-keyboard__meta">最近执行：{{ lastAction }}</span>
      <span class="palette-keyboard__meta">关闭次数：{{ closeCount }}</span>
    </div>
    <ul class="palette-keyboard__keys">
      <li>
        <kbd>↑</kbd><kbd>↓</kbd>
        在可用命令间移动，自动跳过禁用项
      </li>
      <li>
        <kbd>Home</kbd><kbd>End</kbd>
        跳到首个 / 最后一个可用命令（示例首尾均为禁用项）
      </li>
      <li>
        <kbd>Enter</kbd>
        执行当前高亮命令
      </li>
      <li>
        <kbd>Escape</kbd>
        关闭面板
      </li>
    </ul>
    <CommandPalette
      v-model:open="open"
      :items="items"
      placeholder="搜索命令…"
      label="键盘交互示例"
      @select="onSelect"
      @close="onClose"
    />
  </div>
</template>

<style scoped>
.palette-keyboard {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.palette-keyboard__meta {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.palette-keyboard__keys {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
  list-style: none;
}

.palette-keyboard__keys li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.palette-keyboard__keys kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 6px;
  border: 1px solid var(--ud-color-border);
  border-radius: var(--ud-radius-xs);
  background: var(--ud-color-bg-2);
  color: var(--ud-color-text);
  font-family: inherit;
  font-size: var(--ud-font-size-caption);
  line-height: 1;
}
</style>
