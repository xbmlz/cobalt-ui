<script setup lang="ts">
import { Col, Row } from '@universe-ui/vue'
</script>

<template>
  <div class="grid-demo">
    <Row :gutter="{ xs: 8, sm: 16, md: 24 }">
      <Col
        v-for="n in 4"
        :key="n"
        :xs="24"
        :sm="12"
        :md="8"
        :lg="6"
      >
        <div class="grid-demo__cell">
          responsive col
        </div>
      </Col>
    </Row>
    <Row
      :gutter="16"
      class="grid-demo__row"
    >
      <Col flex="1">
        <div class="grid-demo__cell">
          flex 1
        </div>
      </Col>
      <Col flex="160px">
        <div class="grid-demo__cell">
          flex 160px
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
  background: var(--ud-color-brand-subtle);
  color: var(--ud-color-brand-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
  text-align: center;
}
</style>
