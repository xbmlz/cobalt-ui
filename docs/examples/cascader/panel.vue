<script setup lang="ts">
import { Cascader } from '@universe-ui/vue'
import { ref } from 'vue'

const componentItems = Array.from({ length: 12 }, (_, index) => ({
  value: `component-${index + 1}`,
  label: `组件规范条目 ${String(index + 1).padStart(2, '0')}`,
}))

const options = [
  {
    value: 'design',
    label: '设计资源与品牌资产（含图标、插画与字体）',
    children: [
      { value: 'icon', label: '图标资源库（线性 / 面性 / 双色）' },
      { value: 'illustration', label: '插画与场景素材' },
      { value: 'font', label: '品牌字体与排版规范' },
    ],
  },
  {
    value: 'engineering',
    label: '研发效能与工程实践',
    children: [
      {
        value: 'frontend',
        label: '前端组件与设计系统',
        children: componentItems,
      },
      {
        value: 'backend',
        label: '服务端与数据平台',
        children: [
          { value: 'gateway', label: '接口网关' },
          { value: 'storage', label: '数据存储' },
        ],
      },
    ],
  },
  {
    value: 'operations',
    label: '运营与内容管理',
    children: [
      { value: 'content', label: '内容发布' },
      { value: 'analytics', label: '数据分析' },
    ],
  },
]

const value = ref<string | null>(null)
</script>

<template>
  <div class="cascader-panel">
    <Cascader
      v-model="value"
      :options="options"
      placeholder="展开查看面板尺寸与滚动"
      style="width: 320px"
    />
    <div class="cascader-panel__notes">
      <p>
        单列最小 160px、最大 320px，按选项内容伸缩且各列可不等宽；整体最宽 720px。
      </p>
      <p>
        面板最大高度 256px，第三列 12 个选项超出后独立纵向滚动；行高按尺寸为
        28 / 32 / 36px（此处 md 为 32px）。
      </p>
    </div>
  </div>
</template>

<style scoped>
.cascader-panel {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 520px;
}

.cascader-panel__notes {
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.cascader-panel__notes p {
  margin: 0;
}
</style>
