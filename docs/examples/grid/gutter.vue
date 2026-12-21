<script setup lang="ts">
import { Col, Row } from '@universe-ui/vue'
</script>

<template>
  <div class="grid-demo">
    <Row :gutter="[16, 16]">
      <Col
        v-for="n in 8"
        :key="n"
        :span="6"
      >
        <div class="grid-demo__cell">
          col-6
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
  padding: 10px 12px;
  border-radius: var(--ud-radius-s);
  background: var(--ud-color-bg-1);
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
  text-align: center;
}
</style>
