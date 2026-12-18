<script setup lang="ts">
import type { ProListMetas } from '@universe-ui/pro'
import { ProList } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'

const metas: ProListMetas = {
  title: 'name',
  subtitle: 'owner',
  description: 'description',
  avatar: 'avatar',
  tags: 'tags',
  extra: 'updated',
}

const data = [
  {
    id: 1,
    name: '设计系统升级',
    owner: '林安',
    description: '更新组件 Token、表单规范和 Pro 组件文档。',
    avatar: '/photos/photo-1.svg',
    tags: [
      { label: '设计', color: 'blue' },
      { label: '进行中', color: 'green' },
    ],
    updated: '今天 10:30',
  },
  {
    id: 2,
    name: '表格性能优化',
    owner: '周舟',
    description: '优化大数据量下的固定列与滚动渲染。',
    avatar: '/photos/photo-2.svg',
    tags: [
      { label: '研发', color: 'purple' },
      { label: '进行中', color: 'green' },
    ],
    updated: '今天 09:12',
  },
  {
    id: 3,
    name: '组件文档整理',
    owner: '陈默',
    description: '补齐 API 表格与示例说明。',
    avatar: '/photos/photo-1.svg',
    tags: [{ label: '文档' }],
    updated: '昨天 18:40',
  },
  {
    id: 4,
    name: '发布检查',
    owner: '许宁',
    description: '核对测试、类型检查和构建产物。',
    avatar: '/photos/photo-2.svg',
    tags: [{ label: '质量', color: 'orange' }],
    updated: '昨天 16:20',
  },
  {
    id: 5,
    name: '颜色 Token 调整',
    owner: '沈知',
    description: '同步品牌色与中性色变量。',
    avatar: '/photos/photo-1.svg',
    tags: [{ label: '设计', color: 'blue' }],
    updated: '12-16',
  },
]
</script>

<template>
  <div class="pro-list-demo">
    <ProList
      title="项目动态"
      description="metas 负责字段映射，actions 插槽负责行操作。"
      :data="data"
      :metas="metas"
      :columns="2"
      :initial-page-size="4"
    >
      <template #toolbar>
        <Button size="sm">
          新建项目
        </Button>
      </template>
      <template #actions="{ item }">
        <Button
          size="sm"
          type="text"
        >
          查看 {{ item.id }}
        </Button>
      </template>
    </ProList>
  </div>
</template>

<style scoped>
.pro-list-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
