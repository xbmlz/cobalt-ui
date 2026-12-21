<script setup lang="ts">
import { Listbox } from '@universe-ui/vue'
import { ref } from 'vue'

const value = ref('email')

const options = [
  { value: 'email', label: '邮件', description: '发送到工作邮箱' },
  { value: 'sms', label: '短信', description: '发送到绑定手机' },
  { value: 'inbox', label: '站内信', description: '登录后查看' },
  { value: 'legacy', label: '旧版通知（不可用）', disabled: true },
]
</script>

<template>
  <div class="listbox-a11y">
    <div class="listbox-a11y__panel">
      <Listbox
        v-model="value"
        :options="options"
        label="通知方式"
        aria-describedby="listbox-a11y-hint"
      />
      <p
        id="listbox-a11y-hint"
        class="listbox-a11y__hint"
      >
        根节点使用 role="listbox"，选项使用 role="option" 与 aria-selected；聚焦后可用 ArrowUp / ArrowDown /
        Home / End 移动，Enter 或空格选择（禁用项会被跳过）。
      </p>
    </div>
    <div class="listbox-a11y__panel">
      <Listbox
        v-model="value"
        :options="options"
        label="禁用列表"
        disabled
      />
      <p class="listbox-a11y__hint">
        整个列表禁用时设置 aria-disabled，且不进入 Tab 顺序。当前值：{{ value }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.listbox-a11y {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.listbox-a11y__panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 280px;
}

.listbox-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
