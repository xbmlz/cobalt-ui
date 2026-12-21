<script setup lang="ts">
import type { CascaderOption } from '@universe-ui/vue'
import { Cascader } from '@universe-ui/vue'
import { ref } from 'vue'

const options: CascaderOption[] = [
  {
    value: 'east',
    label: '华东',
    children: [
      {
        value: 'zhejiang',
        label: '浙江',
        children: [
          { value: 'hangzhou', label: '杭州' },
          { value: 'ningbo', label: '宁波' },
        ],
      },
      {
        value: 'jiangsu',
        label: '江苏',
        children: [
          { value: 'nanjing', label: '南京' },
          { value: 'suzhou', label: '苏州' },
        ],
      },
    ],
  },
  {
    value: 'south',
    label: '华南',
    children: [
      {
        value: 'guangdong',
        label: '广东',
        children: [
          { value: 'guangzhou', label: '广州' },
          { value: 'shenzhen', label: '深圳' },
        ],
      },
    ],
  },
]

const value = ref<string | null>(null)
</script>

<template>
  <div class="cascader-usage">
    <Cascader
      v-model="value"
      :options="options"
      label="所在地区"
      placeholder="请选择省 / 市"
      clearable
    />
  </div>
  <p class="cascader-usage__hint">
    操作选项之间存在层级关系时，用级联下拉逐级展开选择；建议展开层级不超过 3 层，更深的层级使用 TreeSelect。
  </p>
</template>

<style scoped>
.cascader-usage {
  width: 100%;
  max-width: 320px;
}

.cascader-usage__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
