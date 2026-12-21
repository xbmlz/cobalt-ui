<script setup lang="ts">
import { Steps, StepsItem, Timeline, TimelineItem } from '@universe-ui/vue'
</script>

<template>
  <div class="steps-compare">
    <div class="steps-compare__panel">
      <div class="steps-compare__head">
        <span class="steps-compare__title">Steps · 引导完成任务</span>
        <span class="steps-compare__desc">祈使句、短文案，节点少而聚焦下一步操作。</span>
      </div>
      <Steps :model-value="1">
        <StepsItem title="选择地址" />
        <StepsItem title="填写支付" />
        <StepsItem title="确认订单" />
        <StepsItem title="完成" />
      </Steps>
    </div>
    <div class="steps-compare__panel">
      <div class="steps-compare__head">
        <span class="steps-compare__title">Timeline · 追溯事件</span>
        <span class="steps-compare__desc">陈述句、可带时间与说明，记录已发生的节点。</span>
      </div>
      <Timeline spacing="compact">
        <TimelineItem
          title="订单已提交"
          time="09:12"
          status="finish"
        >
          买家提交订单，等待商家确认。
        </TimelineItem>
        <TimelineItem
          title="商品已出库"
          time="14:30"
          status="finish"
        >
          仓库完成打包并交接给快递。
        </TimelineItem>
        <TimelineItem
          title="运输中"
          time="16:05"
          status="process"
        >
          包裹已到达转运中心。
        </TimelineItem>
        <TimelineItem
          title="等待签收"
          status="wait"
        />
      </Timeline>
    </div>
  </div>
</template>

<style scoped>
.steps-compare {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}

.steps-compare__panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 16px;
  box-sizing: border-box;
  padding: 16px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.steps-compare__head {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.steps-compare__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body);
}

.steps-compare__desc {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
