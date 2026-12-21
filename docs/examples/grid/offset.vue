<script setup lang="ts">
import { Col, Row } from '@universe-ui/vue'
</script>

<template>
  <div class="grid-demo">
    <Row :gutter="16">
      <Col
        :span="6"
        :offset="6"
      >
        <div class="grid-demo__cell">
          offset-6
        </div>
      </Col>
    </Row>
    <Row
      :gutter="16"
      class="grid-demo__row"
    >
      <Col
        v-for="n in 3"
        :key="n"
        :span="8"
        :order="4 - n"
      >
        <div class="grid-demo__cell">
          order {{ 4 - n }}
        </div>
      </Col>
    </Row>
  </div>
</template>

<style scoped>
.grid-demo {
  width: 100%;
}

.grid-demo__row {
  margin-top: 16px;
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
