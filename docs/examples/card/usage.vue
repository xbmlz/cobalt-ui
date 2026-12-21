<script setup lang="ts">
import { Card } from '@universe-ui/vue'
</script>

<template>
  <div class="card-usage">
    <Card
      title="版本发布计划"
      subtitle="版本 2.4 · 本周五发布"
    >
      <p class="card-usage__text">
        本版本包含表格筛选、表单校验与无障碍优化，发布前请完成回归测试。
      </p>
      <p class="card-usage__text">
        同维度的信息聚合在一张卡片中，通过描边、背景或投影与页面分离，便于快速扫读。
      </p>
    </Card>
  </div>
  <p class="card-usage__hint">
    只用于组织同维度的信息；卡片切分过细会降低阅读效率并浪费屏幕空间。
  </p>
</template>

<style scoped>
.card-usage {
  width: 100%;
  max-width: 360px;
}

.card-usage__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.card-usage__text + .card-usage__text {
  margin-top: 8px;
}

.card-usage__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
