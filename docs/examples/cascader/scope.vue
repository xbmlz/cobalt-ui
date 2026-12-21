<script setup lang="ts">
import type { CascaderOption } from '@universe-ui/vue'
import { Cascader } from '@universe-ui/vue'
import { ref } from 'vue'

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江省',
    children: [
      {
        value: 'hangzhou',
        label: '杭州市',
        children: [
          { value: 'xihu', label: '西湖区' },
          { value: 'binjiang', label: '滨江区' },
        ],
      },
      {
        value: 'ningbo',
        label: '宁波市',
        children: [
          { value: 'haishu', label: '海曙区' },
          { value: 'yinzhou', label: '鄞州区' },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏省',
    children: [
      {
        value: 'nanjing',
        label: '南京市',
        children: [
          { value: 'xuanwu', label: '玄武区' },
          { value: 'gulou', label: '鼓楼区' },
        ],
      },
    ],
  },
]

const single = ref<string | null>('hangzhou')
const multi = ref<string[]>(['xihu', 'binjiang'])
const anyLevel = ref<string[]>(['hangzhou'])
const path = ref<string | null>('xihu')
const lazyValue = ref<string | null>(null)
const errorValue = ref<string | null>(null)

const lazyOptions = ref<CascaderOption[]>([
  { value: 'zhejiang', label: '浙江省', isLeaf: false },
  { value: 'jiangsu', label: '江苏省', isLeaf: false },
])

function loadData(currentPath: CascaderOption[]) {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      const target = currentPath.at(-1)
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
  <div class="cascader-scope">
    <div class="cascader-scope__item">
      <span class="cascader-scope__caption">基础单选 + 清除</span>
      <Cascader
        v-model="single"
        :options="options"
        clearable
        placeholder="请选择地区"
      />
    </div>
    <div class="cascader-scope__item">
      <span class="cascader-scope__caption">基础多选 + 全路径标签</span>
      <Cascader
        v-model="multi"
        :options="options"
        multiple
        show-path
        clearable
        placeholder="请选择地区"
      />
    </div>
    <div class="cascader-scope__item">
      <span class="cascader-scope__caption">任意级多选 + 父子联动</span>
      <Cascader
        v-model="anyLevel"
        :options="options"
        multiple
        change-on-select
        clearable
        placeholder="请选择地区"
      />
    </div>
    <div class="cascader-scope__item">
      <span class="cascader-scope__caption">全路径回显与自定义分隔符</span>
      <Cascader
        v-model="path"
        :options="options"
        show-path
        separator=" > "
        placeholder="请选择地区"
      />
    </div>
    <div class="cascader-scope__item">
      <span class="cascader-scope__caption">异步加载（loadData / isLeaf）</span>
      <Cascader
        v-model="lazyValue"
        :options="lazyOptions"
        :load-data="loadData"
        placeholder="展开时加载下级"
      />
    </div>
    <div class="cascader-scope__item">
      <span class="cascader-scope__caption">尺寸、必填与错误状态</span>
      <Cascader
        v-model="errorValue"
        :options="options"
        size="sm"
        required
        error
        label="所在地区"
        message="请选择地区"
        placeholder="请选择地区"
      />
    </div>
  </div>
  <p class="cascader-scope__hint">
    四种选择模式、全路径回显、清除与标签移除、父子级联勾选、异步懒加载、sizes 尺寸与 disabled / readonly / error / required 状态均已实现。
  </p>
</template>

<style scoped>
.cascader-scope {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  width: 100%;
}

.cascader-scope__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.cascader-scope__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.cascader-scope__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
