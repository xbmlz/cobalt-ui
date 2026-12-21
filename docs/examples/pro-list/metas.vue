<script setup lang="ts">
import type { ProListMetas } from '@universe-ui/pro'
import { ProList } from '@universe-ui/pro'

const metas: ProListMetas = {
  title: item => `${String(item.name)} · ${String(item.code)}`,
  subtitle: 'owner',
  description: (item) => `摘要：${String(item.summary)}（${String(item.region)}）`,
  avatar: 'avatar',
  tags: item => item.labels,
  extra: (item, index) => `#${index + 1} ${String(item.updated)}`,
}

const data = [
  {
    id: 1,
    name: '设计系统',
    code: 'DS-01',
    owner: '林安',
    summary: '统一组件规范与 Token',
    region: '上海',
    avatar: '/photos/photo-1.svg',
    labels: '设计',
    updated: '今天 10:30',
  },
  {
    id: 2,
    name: '表格优化',
    code: 'TB-02',
    owner: '周舟',
    summary: '优化固定列与滚动渲染',
    region: '杭州',
    avatar: '/photos/photo-2.svg',
    labels: ['研发', '进行中'],
    updated: '今天 09:12',
  },
  {
    id: 3,
    name: '文档站',
    code: 'DOC-03',
    owner: '陈默',
    summary: '补齐 Pro 组件示例与 API 说明',
    region: '北京',
    avatar: '/photos/photo-1.svg',
    labels: [
      { label: '文档', color: 'blue' },
      { label: '已完成', color: 'green' },
    ],
    updated: '昨天 18:40',
  },
]
</script>

<template>
  <div class="pro-list-metas-demo">
    <ProList
      title="metas 字段映射"
      description="字符串键与函数映射混用，tags 支持字符串、字符串数组和对象数组。"
      :data="data"
      :metas="metas"
      :pagination="false"
    />
  </div>
</template>

<style scoped>
.pro-list-metas-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
