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

const single = ref<string | null>('xihu')
const multi = ref<string[]>(['xihu', 'binjiang'])
const anyLevel = ref<string[]>(['hangzhou'])
</script>

<template>
  <div class="cascader-anatomy">
    <div class="cascader-anatomy__item">
      <span class="cascader-anatomy__caption">
        触发区域 + 已选择项（末级）+ 清除按钮
      </span>
      <Cascader
        v-model="single"
        :options="options"
        label="单选"
        placeholder="请选择地区"
        clearable
      />
    </div>
    <div class="cascader-anatomy__item">
      <span class="cascader-anatomy__caption">
        多选复选框 + 标签回显（全路径）
      </span>
      <Cascader
        v-model="multi"
        :options="options"
        multiple
        show-path
        clearable
        label="多选"
        placeholder="请选择地区"
      />
    </div>
    <div class="cascader-anatomy__item">
      <span class="cascader-anatomy__caption">
        任意级多选：父级复选框（全选 / 半选）与父级回显
      </span>
      <Cascader
        v-model="anyLevel"
        :options="options"
        multiple
        change-on-select
        label="任意级多选"
        placeholder="请选择地区"
      />
    </div>
  </div>
  <p class="cascader-anatomy__hint">
    打开面板可见下拉选框：父级菜单项为文本加下级展开箭头，子级菜单项带勾选样式；多选时显示复选框；
    选项过长时每列独立滚动。清除按钮在 clearable 且已选择时悬停显示。
  </p>
</template>

<style scoped>
.cascader-anatomy {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  width: 100%;
}

.cascader-anatomy__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.cascader-anatomy__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.cascader-anatomy__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
