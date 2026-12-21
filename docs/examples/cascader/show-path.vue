<script setup lang="ts">
import { Cascader } from '@universe-ui/vue'
import { ref } from 'vue'

const options = [
  {
    value: 'east',
    label: '华东',
    children: [
      {
        value: 'zhejiang',
        label: '浙江',
        children: [
          {
            value: 'hangzhou',
            label: '杭州',
            children: [
              { value: 'xihu', label: '西湖区' },
              { value: 'binjiang', label: '滨江区' },
            ],
          },
          {
            value: 'ningbo',
            label: '宁波',
            children: [
              { value: 'haishu', label: '海曙区' },
              { value: 'yinzhou', label: '鄞州区' },
            ],
          },
        ],
      },
      {
        value: 'jiangsu',
        label: '江苏',
        children: [
          {
            value: 'nanjing',
            label: '南京',
            children: [
              { value: 'xuanwu', label: '玄武区' },
              { value: 'gulou', label: '鼓楼区' },
            ],
          },
        ],
      },
    ],
  },
]

const leafValue = ref<string | null>('xihu')
const pathValue = ref<string | null>('binjiang')
</script>

<template>
  <div class="cascader-show-path">
    <div class="cascader-show-path__item">
      <Cascader
        v-model="leafValue"
        :options="options"
        label="默认仅末级"
        placeholder="请选择地区"
      />
      <span class="cascader-show-path__hint">
        当前值：{{ leafValue ?? '未选择' }}
      </span>
    </div>
    <div class="cascader-show-path__item">
      <Cascader
        v-model="pathValue"
        :options="options"
        show-path
        separator=" / "
        clearable
        label="全路径回显"
        placeholder="请选择地区"
      />
      <span class="cascader-show-path__hint">
        当前值：{{ pathValue ?? '未选择' }}；分隔符为 " / "
      </span>
    </div>
  </div>
</template>

<style scoped>
.cascader-show-path {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  width: 100%;
}

.cascader-show-path__item {
  display: flex;
  flex: 1 1 280px;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  max-width: 360px;
}

.cascader-show-path__hint {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
