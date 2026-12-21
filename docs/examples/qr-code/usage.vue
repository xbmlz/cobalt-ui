<script setup lang="ts">
import { QrCode } from '@universe-ui/vue'
</script>

<template>
  <div class="qr-usage">
    <div class="qr-usage__item">
      <QrCode
        value="https://example.com/universe-ui"
        :size="140"
        :margin="2"
        label="Universe UI 文档二维码"
      />
      <span class="qr-usage__label">margin 为 2 个模块静区</span>
    </div>
    <div class="qr-usage__item">
      <QrCode
        class="qr-usage__custom"
        value="Universe Design"
        :size="140"
        :margin="2"
        label="Universe Design 二维码"
      />
      <span class="qr-usage__label">通过 CSS 变量覆盖前景色与背景色</span>
    </div>
  </div>
</template>

<style scoped>
.qr-usage {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.qr-usage__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.qr-usage__custom {
  --ud-qr-code-color: var(--ud-color-brand);
  --ud-qr-code-bg: var(--ud-color-bg-2);
}

.qr-usage__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
