<script setup lang="ts">
import { ColorPicker } from '@universe-ui/vue'
import { ref } from 'vue'

const swatches = [
  '#ffffff',
  '#3270ff',
  '#34c724',
  '#7f3bf5',
  '#ffc60c',
  '#f54a45',
  '#f2f3f5',
  '#f0f4ff',
  '#f0fbef',
  '#f7f1fe',
  '#fdf9ed',
  '#fef1f1',
]

const full = ref('#3270ff')
const limited = ref('#34c724')
const custom = ref('#7f3bf5')
const recent = ref('#ffc60c')
const disabled = ref('#f54a45')
</script>

<template>
  <div class="color-scope">
    <div class="color-scope__item">
      <span class="color-scope__caption">全量色板与自定义入口</span>
      <ColorPicker
        v-model="full"
        placeholder="选择颜色"
      />
      <span class="color-scope__value">当前：{{ full || '未选择' }}</span>
    </div>
    <div class="color-scope__item">
      <span class="color-scope__caption">限量色板 + 列数 + 取消颜色</span>
      <ColorPicker
        v-model="limited"
        :swatches="swatches"
        :columns="4"
        allow-no-color
        :allow-custom="false"
        placeholder="选择主题色"
      />
      <span class="color-scope__value">当前：{{ limited || '未选择' }}</span>
    </div>
    <div class="color-scope__item">
      <span class="color-scope__caption">直接进入自定义选色</span>
      <ColorPicker
        v-model="custom"
        :swatches="[]"
        placeholder="自定义颜色"
      />
      <span class="color-scope__value">当前：{{ custom || '未选择' }}</span>
    </div>
    <div class="color-scope__item">
      <span class="color-scope__caption">最近使用与持久化（remember / storage-key）</span>
      <ColorPicker
        v-model="recent"
        :swatches="swatches"
        :allow-custom="false"
        storage-key="ud-demo-color-recent"
        placeholder="选择颜色"
      />
      <span class="color-scope__value">当前：{{ recent || '未选择' }}</span>
    </div>
    <div class="color-scope__item">
      <span class="color-scope__caption">禁用状态</span>
      <ColorPicker
        v-model="disabled"
        disabled
        :swatches="swatches"
        :allow-custom="false"
      />
      <span class="color-scope__value">保留当前色值：{{ disabled }}</span>
    </div>
  </div>
  <p class="color-scope__hint">
    选择色块后面板立即关闭；暂无确认 / 取消按钮。自定义选色区支持点选或拖拽，色相滑块与 HEX / RGB 输入会同步当前颜色。
  </p>
</template>

<style scoped>
.color-scope {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  width: 100%;
}

.color-scope__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.color-scope__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.color-scope__value {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.color-scope__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
