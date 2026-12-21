<script setup lang="ts">
import { Local, Truck } from '@icon-park/vue-next'
import { Timeline, TimelineItem } from '@universe-ui/vue'
</script>

<template>
  <div class="timeline-anatomy">
    <Timeline>
      <TimelineItem
        title="订单已提交"
        time="03-01 09:12"
        status="finish"
      >
        买家提交订单并完成支付。
      </TimelineItem>
      <TimelineItem
        title="商品出库"
        time="03-01 14:30"
        status="process"
      >
        <template #icon>
          <Truck
            theme="filled"
            :size="12"
          />
        </template>
        仓库完成打包，等待快递揽收。
      </TimelineItem>
      <TimelineItem
        title="运输中"
        time="03-02 08:15"
        status="wait"
      >
        <template #icon>
          <Local
            theme="filled"
            :size="12"
          />
        </template>
        包裹已到达转运中心。
      </TimelineItem>
    </Timeline>
    <p class="timeline-anatomy__hint">
      连接线串联节点；节点标签默认圆点，也可通过 icon 插槽替换；标题、时间与辅助信息按需显示。
    </p>
  </div>
</template>

<style scoped>
.timeline-anatomy {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.timeline-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
