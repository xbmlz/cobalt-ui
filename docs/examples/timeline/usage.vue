<script setup lang="ts">
import { Button, Timeline, TimelineItem } from '@universe-ui/vue'
import { computed, ref } from 'vue'

const reversed = ref(false)

const events = [
  {
    title: '订单已提交',
    time: '2024-03-01 09:12',
    status: 'finish' as const,
    description: '买家提交订单并完成支付，等待商家确认。',
  },
  {
    title: '商家已接单',
    time: '2024-03-01 09:40',
    status: 'finish' as const,
    description: '商家确认库存充足，准备安排出库。',
  },
  {
    title: '商品出库',
    time: '2024-03-01 14:30',
    status: 'finish' as const,
    description: '仓库完成打包，包裹已交接给快递员。',
  },
  {
    title: '运输中',
    time: '2024-03-02 08:15',
    status: 'process' as const,
    description: '包裹已到达杭州转运中心，等待派送。',
  },
]

const orderedEvents = computed(() => (reversed.value ? [...events].reverse() : events))
</script>

<template>
  <div class="timeline-usage">
    <Timeline>
      <TimelineItem
        v-for="event in orderedEvents"
        :key="event.title"
        :title="event.title"
        :time="event.time"
        :status="event.status"
      >
        {{ event.description }}
      </TimelineItem>
    </Timeline>
    <div class="timeline-usage__footer">
      <Button
        type="secondary"
        size="sm"
        @click="reversed = !reversed"
      >
        {{ reversed ? '恢复正序' : '按倒序查看' }}
      </Button>
      <span class="timeline-usage__hint">
        事件追溯场景：节点包含时间与陈述句说明，正序或倒序由调用方控制。
      </span>
    </div>
  </div>
</template>

<style scoped>
.timeline-usage {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 16px;
}

.timeline-usage__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.timeline-usage__hint {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
