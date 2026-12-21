<script setup lang="ts">
import { Col, Row } from '@universe-ui/vue'
</script>

<template>
  <div class="grid-demo">
    <Row
      :gutter="16"
      align="middle"
      justify="space-between"
      class="grid-demo__row"
    >
      <Col :span="4">
        <div class="grid-demo__cell">
          纵向居中
        </div>
      </Col>
      <Col :span="4">
        <div class="grid-demo__cell grid-demo__cell--tall">
          较高内容
        </div>
      </Col>
      <Col :span="4">
        <div class="grid-demo__cell">
          纵向居中
        </div>
      </Col>
    </Row>
  </div>
</template>

<style scoped>
.grid-demo {
  width: 100%;
}

.grid-demo__cell {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 8px 12px;
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-brand-subtle);
  color: var(--ud-color-brand-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.grid-demo__cell--tall {
  min-height: 72px;
}
</style>
