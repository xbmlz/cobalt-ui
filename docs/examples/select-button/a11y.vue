<script setup lang="ts">
import { SelectButton } from '@universe-ui/vue'
import { ref } from 'vue'

const align = ref('left')

const alignOptions = [
  { value: 'left', label: '左对齐' },
  { value: 'center', label: '居中' },
  { value: 'right', label: '右对齐' },
  { value: 'justify', label: '两端对齐', disabled: true },
]
</script>

<template>
  <div class="select-button-a11y">
    <SelectButton
      v-model="align"
      :options="alignOptions"
      label="文本对齐方式"
    />
    <p class="select-button-a11y__hint">
      单选按钮组使用 radiogroup / radio 与 aria-checked。聚焦后按方向键在可用选项间移动焦点并更新选中项，Home / End 跳到首尾；「两端对齐」禁用后会被跳过。
    </p>
    <span class="select-button-a11y__status">当前选中：{{ align }}</span>
  </div>
</template>

<style scoped>
.select-button-a11y {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.select-button-a11y__hint,
.select-button-a11y__status {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
