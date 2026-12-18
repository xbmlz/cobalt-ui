<script setup lang="ts">
import type { ProListMetas, ProListRequest } from '@universe-ui/pro'
import { ProList } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { reactive } from 'vue'

const metas: ProListMetas = {
  title: 'name',
  subtitle: 'owner',
  description: 'description',
  avatar: 'avatar',
  tags: 'tags',
  extra: 'updated',
}

const allProjects = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  name: `项目 ${index + 1}`,
  owner: index % 2 === 0 ? '林安' : '周舟',
  category: index % 3 === 0 ? 'design' : 'develop',
  description: index % 3 === 0 ? '设计体验与规范优化。' : '工程实现与性能优化。',
  avatar: index % 2 === 0 ? '/photos/photo-1.svg' : '/photos/photo-2.svg',
  tags: index % 3 === 0
    ? [{ label: '设计', color: 'blue' }, { label: '进行中', color: 'green' }]
    : [{ label: '研发', color: 'purple' }],
  updated: `今天 ${9 + (index % 5)}:00`,
}))

const params = reactive<{ category: string }>({ category: '' })

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const request: ProListRequest = async (requestParams) => {
  await delay(280)
  const filtered = allProjects.filter(item => !requestParams.category || item.category === requestParams.category)
  const start = (requestParams.current - 1) * requestParams.pageSize
  return {
    data: filtered.slice(start, start + requestParams.pageSize),
    total: filtered.length,
  }
}
</script>

<template>
  <div class="pro-list-request-demo">
    <ProList
      title="项目列表（请求模式）"
      description="切换分类会重置到第一页并取消未完成请求。"
      :metas="metas"
      :request="request"
      :params="params"
      :initial-page-size="3"
      :columns="2"
    >
      <template #toolbar>
        <Button
          size="sm"
          :type="params.category === '' ? 'primary' : 'secondary'"
          @click="params.category = ''"
        >
          全部
        </Button>
        <Button
          size="sm"
          :type="params.category === 'design' ? 'primary' : 'secondary'"
          @click="params.category = 'design'"
        >
          设计
        </Button>
        <Button
          size="sm"
          :type="params.category === 'develop' ? 'primary' : 'secondary'"
          @click="params.category = 'develop'"
        >
          研发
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
.pro-list-request-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
