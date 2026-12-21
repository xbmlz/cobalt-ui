<script setup lang="ts">
import { ColorPicker } from '@universe-ui/vue'
import { ref } from 'vue'

const swatches = ['#3270ff', '#34c724', '#ffc60c', '#f54a45', '#7f3bf5', '#00d6b9']
const empty = ref('')
const selected = ref('#3270ff')
const lastEvent = ref('—')

function onChange(value: string) {
  lastEvent.value = `change: ${value}`
}

function onClear() {
  lastEvent.value = 'clear: 已取消颜色'
}

function onVisibleChange(open: boolean) {
  lastEvent.value = open ? 'visibleChange: 面板打开' : 'visibleChange: 面板关闭'
}
</script>

<template>
  <div class="color-states">
    <div class="color-states__item">
      <span class="color-states__label">默认（无选中）</span>
      <ColorPicker
        v-model="empty"
        placeholder="默认（无选中）"
        @change="onChange"
        @clear="onClear"
        @visible-change="onVisibleChange"
      />
    </div>
    <div class="color-states__item">
      <span class="color-states__label">当前选中（Selected）</span>
      <ColorPicker
        v-model="selected"
        :swatches="swatches"
        :columns="6"
        :allow-custom="false"
        allow-no-color
        @change="onChange"
        @clear="onClear"
        @visible-change="onVisibleChange"
      />
    </div>
    <p class="color-states__event">
      最近事件：{{ lastEvent }}
    </p>
    <p class="color-states__hint">
      入口悬停时边框转为品牌色；色块悬停出现 3px 外描边，当前选中色块带 2px 品牌色描边与勾选图标。
      点选色块或「取消颜色」后立即生效并关闭面板。
    </p>
  </div>
</template>

<style scoped>
.color-states {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 24px;
  width: 100%;
}

.color-states__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 240px;
  max-width: 100%;
}

.color-states__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.color-states__event,
.color-states__hint {
  flex-basis: 100%;
  margin: 0;
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.color-states__event {
  color: var(--ud-color-text-secondary);
}

.color-states__hint {
  color: var(--ud-color-text-placeholder);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
