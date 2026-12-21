<script setup lang="ts">
import type { CascaderOption } from '@universe-ui/vue'
import { Cascader } from '@universe-ui/vue'
import { ref } from 'vue'

const value = ref<string | null>(null)
const options = ref<CascaderOption[]>([
  { value: 'zhejiang', label: '浙江省', isLeaf: false },
  { value: 'jiangsu', label: '江苏省', isLeaf: false },
])

function loadData(path: CascaderOption[]) {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      const target = path.at(-1)
      if (!target)
        return
      target.children = [
        { value: `${target.value}-hangzhou`, label: `${target.label} - 杭州市` },
        { value: `${target.value}-ningbo`, label: `${target.label} - 宁波市` },
      ]
      resolve()
    }, 300)
  })
}
</script>

<template>
  <Cascader
    v-model="value"
    :options="options"
    :load-data="loadData"
    placeholder="展开时加载下级"
  />
</template>
