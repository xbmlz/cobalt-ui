<script setup lang="ts">
import { ColorPicker } from '@universe-ui/vue'
import { ref } from 'vue'

const swatches = [
  '#3270ff',
  '#34c724',
  '#ffc60c',
  '#f54a45',
  '#7f3bf5',
  '#00d6b9',
  '#f2f3f5',
  '#1f2329',
]

const full = ref('#3270ff')
const limited = ref('#34c724')
const custom = ref('#7f3bf5')
</script>

<template>
  <div class="color-anatomy">
    <div class="color-anatomy__item">
      <span class="color-anatomy__caption">
        色块面板 + 色彩自定义入口（Custom color）
      </span>
      <ColorPicker
        v-model="full"
        label="主题色"
        placeholder="选择颜色"
      />
      <span class="color-anatomy__note">
        默认六列全量色板，面板底部为 Custom color 入口。
      </span>
    </div>
    <div class="color-anatomy__item">
      <span class="color-anatomy__caption">
        限量色板（columns 控制列数）+ 取消颜色色块
      </span>
      <ColorPicker
        v-model="limited"
        :swatches="swatches"
        :columns="4"
        allow-no-color
        :allow-custom="false"
        label="标签色"
        placeholder="选择颜色"
      />
      <span class="color-anatomy__note">
        色块按列数自动换行；allow-no-color 增加取消颜色色块。
      </span>
    </div>
    <div class="color-anatomy__item">
      <span class="color-anatomy__caption">
        自定义选色区 + 色相滑块 + HEX / RGB 输入
      </span>
      <ColorPicker
        v-model="custom"
        :swatches="[]"
        label="自定义颜色"
        placeholder="选择颜色"
      />
      <span class="color-anatomy__note">
        swatches 为空时直接进入自定义选色区，当前色值随选色实时预览。
      </span>
    </div>
  </div>
  <p class="color-anatomy__hint">
    组成要素：1. 色块面板（行数、列数可配置）；2. 色彩自定义入口（可选）；3. 自定义选色区；4. 色相滑块；5. HEX / R / G / B 输入；6. 当前色值。
  </p>
</template>

<style scoped>
.color-anatomy {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  width: 100%;
}

.color-anatomy__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.color-anatomy__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.color-anatomy__note {
  color: var(--ud-color-text-placeholder);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.color-anatomy__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
