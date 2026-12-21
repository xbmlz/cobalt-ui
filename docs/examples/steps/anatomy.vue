<script setup lang="ts">
import { Steps, StepsItem } from '@universe-ui/vue'
import { ref } from 'vue'

const active = ref(1)
</script>

<template>
  <div class="steps-anatomy">
    <Steps v-model="active">
      <StepsItem
        title="填写信息"
        description="联系人与地址"
      />
      <StepsItem
        title="确认订单"
        description="核对商品与金额"
      />
      <StepsItem
        title="完成"
        description="等待发货"
      />
    </Steps>
    <ul class="steps-anatomy__legend">
      <li><strong>步骤节点</strong>：数字、完成勾选或错误图标，展示每个步骤的状态。</li>
      <li><strong>标题</strong>：步骤标题文本，简明描述当前动作。</li>
      <li><strong>辅助说明（可选）</strong>：补充该步骤需要完成的内容。</li>
      <li><strong>连接线</strong>：串联相邻步骤节点，表达先后顺序。</li>
    </ul>
  </div>
</template>

<style scoped>
.steps-anatomy {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.steps-anatomy__legend {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 8px 16px;
  margin: 0;
  padding-left: 18px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.steps-anatomy__legend strong {
  color: var(--ud-color-text);
  font-weight: var(--ud-font-weight-medium);
}
</style>
