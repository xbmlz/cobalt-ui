<script setup lang="ts">
import { Transfer } from '@universe-ui/vue'
import { ref } from 'vue'

const data = [
  { key: 'design', label: '设计系统', description: 'Figma 组件与规范' },
  { key: 'vue', label: 'Vue 组件库', description: 'Vue 3 + TypeScript' },
  { key: 'icon', label: '图标库', description: 'IconPark 图标集' },
  { key: 'token', label: 'Design Token', description: '颜色、字体与间距' },
]
const compactValue = ref<string[]>(['design'])
const defaultHeightValue = ref<string[]>(['vue', 'token'])
</script>

<template>
  <div class="transfer-sizes">
    <div class="transfer-sizes__item">
      <p class="transfer-sizes__label">
        最小高度 240px
      </p>
      <Transfer
        v-model="compactValue"
        :data="data"
        :height="240"
      />
    </div>
    <div class="transfer-sizes__item">
      <p class="transfer-sizes__label">
        默认高度 320px
      </p>
      <Transfer
        v-model="defaultHeightValue"
        :data="data"
        :height="320"
      />
    </div>
    <p class="transfer-sizes__hint">
      建议宽度 544px - 960px；高度默认 320px，最小 240px，也可传入 CSS 高度字符串。
    </p>
  </div>
</template>

<style scoped>
.transfer-sizes {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 24px;
}

.transfer-sizes__label {
  margin: 0 0 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.transfer-sizes__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
