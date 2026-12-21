<script setup lang="ts">
import { TimePicker } from '@universe-ui/vue'
import { ref } from 'vue'

const combined = ref<string | null>('09:30')
const split = ref<string | null>('16:30:00')
const twelve = ref<string | null>('14:30')
const bounded = ref<string | null>('10:00')
const invalid = ref<string | null>(null)
</script>

<template>
  <div class="ud-doc-fields">
    <TimePicker
      v-model="combined"
      label="合并 · 30 分钟步进"
      :minute-step="30"
      style="width: 240px"
    />
    <TimePicker
      v-model="split"
      label="独立 · 精确到秒"
      mode="split"
      format="HH:mm:ss"
      :minute-step="5"
      style="width: 240px"
    />
    <TimePicker
      v-model="twelve"
      label="12 小时制 · 此刻 / 确认"
      use-12-hours
      show-now
      show-footer
      style="width: 240px"
    />
    <TimePicker
      v-model="bounded"
      label="时间边界 · 隐藏禁用项"
      min="09:00"
      max="18:00"
      hide-disabled-options
      style="width: 240px"
    />
    <TimePicker
      v-model="invalid"
      label="错误状态 · 小尺寸"
      size="sm"
      error
      required
      message="请选择有效时间"
      style="width: 240px"
    />
  </div>
</template>

<style scoped>
.ud-doc-fields {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>
