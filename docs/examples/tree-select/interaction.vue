<script setup lang="ts">
import { TreeSelect } from '@universe-ui/vue'
import { ref } from 'vue'

const options = [
  {
    value: 'product',
    label: '产品部',
    children: [
      {
        value: 'design',
        label: '设计组',
        children: [
          { value: 'ux', label: '交互设计' },
          { value: 'ui', label: '视觉设计' },
        ],
      },
      {
        value: 'pm',
        label: '产品组',
        children: [
          { value: 'growth', label: '增长产品' },
          { value: 'platform', label: '平台产品' },
        ],
      },
    ],
  },
  {
    value: 'tech',
    label: '技术部',
    children: [
      { value: 'web', label: 'Web 前端' },
      { value: 'infra', label: '基础架构' },
    ],
  },
  {
    value: 'ops',
    label: '运营部',
    selectable: false,
    children: [
      { value: 'content', label: '内容运营' },
      { value: 'community', label: '社区运营' },
    ],
  },
]

const values = ref<string[]>(['ux'])
const visible = ref(false)
const lastEvent = ref('暂无事件')

function onChange(next: string | string[] | null) {
  lastEvent.value = `change：${Array.isArray(next) ? next.join('、') || '无' : next ?? '空'}`
}

function onClear() {
  lastEvent.value = 'clear：已清空选择'
}

function onVisibleChange(open: boolean) {
  visible.value = open
  lastEvent.value = `visibleChange：${open ? '展开' : '收起'}`
}
</script>

<template>
  <div class="tree-interaction">
    <TreeSelect
      v-model="values"
      :options="options"
      multiple
      checkable
      searchable
      clearable
      placeholder="请选择部门"
      @change="onChange"
      @clear="onClear"
      @visible-change="onVisibleChange"
    />
    <p class="tree-interaction__value">
      面板{{ visible ? '已展开' : '已收起' }} · {{ lastEvent }}。勾选父级会级联子级，部分选中显示半选；Escape 可收起面板。
    </p>
  </div>
</template>

<style scoped>
.tree-interaction {
  box-sizing: border-box;
  width: 100%;
}

.tree-interaction :deep(.ud-tree-select) {
  width: 420px;
  max-width: 100%;
}

.tree-interaction__value {
  margin: 12px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
