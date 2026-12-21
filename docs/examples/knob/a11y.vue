<script setup lang="ts">
import { Knob } from '@universe-ui/vue'
import { ref } from 'vue'

const volume = ref(40)
const locked = ref(70)
</script>

<template>
  <div class="knob-a11y">
    <div class="ud-demo-row">
      <div class="knob-a11y__item">
        <Knob
          v-model="volume"
          label="音量"
          :step="5"
        />
        <span class="knob-a11y__value">当前 {{ volume }}</span>
      </div>
      <div class="knob-a11y__item">
        <Knob
          v-model="locked"
          label="锁定音量"
          disabled
        />
        <span class="knob-a11y__value">禁用（不可聚焦）</span>
      </div>
    </div>
    <p class="knob-a11y__hint">
      根节点使用 role="slider" 并提供 aria-valuemin / aria-valuemax / aria-valuenow；聚焦后可用方向键按步长调整，
      PageUp / PageDown 调整 10 步，Home / End 跳到最小 / 最大值。
    </p>
  </div>
</template>

<style scoped>
.knob-a11y {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.knob-a11y__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.knob-a11y__value {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.knob-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
