<script setup lang="ts">
import { Collapse, CollapseItem } from '@universe-ui/vue'
import { ref } from 'vue'

const open = ref<string[]>(['shipping'])
</script>

<template>
  <div class="collapse-usage">
    <Collapse v-model="open">
      <CollapseItem
        name="order"
        title="订单信息"
      >
        订单号 SO-2024-0916，下单时间 2024/09/16 10:30。
      </CollapseItem>
      <CollapseItem
        name="shipping"
        title="配送信息"
      >
        收货地址：杭州市西湖区；预计 2024/09/18 前送达。
      </CollapseItem>
      <CollapseItem
        name="invoice"
        title="发票信息"
      >
        电子普通发票，将在订单完成后发送至预留邮箱。
      </CollapseItem>
    </Collapse>
  </div>
  <p class="collapse-usage__hint">
    表单、信息详情等空间有限的场景，可先展示关键信息，再按需展开其余内容。
  </p>
</template>

<style scoped>
.collapse-usage {
  width: 100%;
  max-width: 560px;
}

.collapse-usage__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
