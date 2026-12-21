<script setup lang="ts">
import { Col, Row } from '@universe-ui/vue'
</script>

<template>
  <div class="grid-scope">
    <Row
      :gutter="[16, 16]"
      align="middle"
    >
      <Col
        :span="8"
        :offset="2"
        :order="2"
        :xs="24"
        :md="8"
      >
        <div class="grid-scope__cell">
          span 8 · offset 2 · order 2 · md 8
        </div>
      </Col>
      <Col
        :span="6"
        :order="1"
        :xs="24"
        :md="6"
      >
        <div class="grid-scope__cell">
          span 6 · order 1 · md 6
        </div>
      </Col>
      <Col
        :flex="1"
        :xs="24"
      >
        <div class="grid-scope__cell grid-scope__cell--flex">
          flex 1 填充剩余宽度（xs 24）
        </div>
      </Col>
    </Row>
    <p class="grid-scope__hint">
      24 列、响应式断点与 gutter、align / justify / wrap、offset、order、push / pull 与 flex 均由纯 CSS 实现。
    </p>
  </div>
</template>

<style scoped>
.grid-scope {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.grid-scope__cell {
  padding: 10px 12px;
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-brand-subtle);
  color: var(--ud-color-brand-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
  text-align: center;
}

.grid-scope__cell--flex {
  background: var(--ud-color-bg-2);
  color: var(--ud-color-text);
}

.grid-scope__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
