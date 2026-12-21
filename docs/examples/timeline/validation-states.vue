<script setup lang="ts">
import { Timeline, TimelineItem } from '@universe-ui/vue'
</script>

<template>
  <Timeline>
    <TimelineItem
      title="校验通过"
      time="09:00"
      status="success"
    />
    <TimelineItem
      title="需要补充材料"
      time="10:15"
      status="warning"
    >
      可以继续后续流程
    </TimelineItem>
    <TimelineItem
      title="字段异常"
      time="11:00"
      status="error"
    >
      不阻断后续节点
    </TimelineItem>
    <TimelineItem
      title="校验失败"
      time="11:30"
      status="failed"
    >
      流程终止，连接线在此截断
    </TimelineItem>
  </Timeline>
</template>
