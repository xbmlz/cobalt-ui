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
        ],
      },
    ],
  },
]

const value = ref<string | null>(null)
const disabledValue = ref<string | null>('hangzhou')
const panelOpen = ref(false)
const lastEvent = ref('—')

function onVisibleChange(open: boolean) {
  panelOpen.value = open
  lastEvent.value = open ? 'visibleChange: 展开' : 'visibleChange: 收起'
}
</script>

<template>
  <div class="cascader-a11y">
    <div class="cascader-a11y__grid">
      <div class="cascader-a11y__item">
        <Cascader
          v-model="value"
          :options="options"
          label="所在地区"
          placeholder="Enter / Space 展开"
          clearable
          @visible-change="onVisibleChange"
        />
        <span class="cascader-a11y__caption">
          触发框为 combobox 并同步 aria-expanded；Enter / Space 展开，Escape 收起
        </span>
      </div>
      <div class="cascader-a11y__item">
        <Cascader
          v-model="disabledValue"
          :options="options"
          label="禁用状态"
          disabled
        />
        <span class="cascader-a11y__caption">
          禁用时 tabindex="-1" 并标记 aria-disabled
        </span>
      </div>
    </div>
    <p class="cascader-a11y__status">
      面板状态：{{ panelOpen ? '展开' : '收起' }}（aria-expanded 同步为 {{ panelOpen }}）；最近事件：{{ lastEvent }}
    </p>
    <p class="cascader-a11y__hint">
      选项是原生按钮，可通过 Tab 逐个聚焦。当前未提供 role="listbox" / role="option"、方向键列内移动与面板焦点陷阱，多选复选框尚未暴露完整 ARIA 状态。
    </p>
  </div>
</template>

<style scoped>
.cascader-a11y {
  box-sizing: border-box;
  width: 100%;
}

.cascader-a11y__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  max-width: 640px;
}

.cascader-a11y__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.cascader-a11y__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.cascader-a11y__status {
  margin: 16px 0 0;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.cascader-a11y__hint {
  margin: 8px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
