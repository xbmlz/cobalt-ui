<script setup lang="ts">
import { ColorPicker } from '@universe-ui/vue'
import { ref } from 'vue'

const swatches = ['#3270ff', '#34c724', '#ffc60c', '#f54a45', '#7f3bf5', '#00d6b9']

const color = ref('#3270ff')
const locked = ref('#34c724')
const panelOpen = ref(false)
const lastEvent = ref('—')

function onChange(value: string) {
  lastEvent.value = `change: ${value}`
}

function onVisibleChange(open: boolean) {
  panelOpen.value = open
  lastEvent.value = open ? 'visibleChange: 面板展开' : 'visibleChange: 面板收起'
}
</script>

<template>
  <div class="color-a11y">
    <div class="color-a11y__grid">
      <div class="color-a11y__item">
        <ColorPicker
          v-model="color"
          label="主题色"
          required
          :swatches="swatches"
          :allow-custom="false"
          @change="onChange"
          @visible-change="onVisibleChange"
        />
        <span class="color-a11y__caption">
          入口按钮带 aria-expanded（当前 {{ panelOpen }}）与 aria-required；色块以 HEX 色值作为名称
        </span>
      </div>
      <div class="color-a11y__item">
        <ColorPicker
          v-model="locked"
          label="禁用颜色"
          disabled
          :swatches="swatches"
          :allow-custom="false"
        />
        <span class="color-a11y__caption">
          禁用时入口按钮不可聚焦，面板无法打开
        </span>
      </div>
    </div>
    <p class="color-a11y__status">
      最近事件：{{ lastEvent }}
    </p>
    <p class="color-a11y__hint">
      Tab 聚焦入口按钮后，按 Enter / Space 展开面板；色相滑块和色值输入都有标签。当前自定义选色区仅支持指针操作，
      面板没有独立的 role="dialog"，也没有 Esc 关闭处理。
    </p>
  </div>
</template>

<style scoped>
.color-a11y {
  box-sizing: border-box;
  width: 100%;
}

.color-a11y__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  max-width: 640px;
}

.color-a11y__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.color-a11y__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.color-a11y__status {
  margin: 16px 0 0;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.color-a11y__hint {
  margin: 8px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
