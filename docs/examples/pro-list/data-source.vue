<script setup lang="ts">
import type { ProListMetas, ProListRequest } from '@universe-ui/pro'
import { ProList } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const metas: ProListMetas = {
  title: 'name',
  subtitle: 'owner',
  description: 'description',
  tags: 'tags',
  extra: 'updated',
}

const localData = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  name: `本地任务 ${index + 1}`,
  owner: index % 2 === 0 ? '林安' : '周舟',
  description: '本地模式使用 data，组件负责切片分页。',
  tags: index % 2 === 0
    ? [{ label: '设计', color: 'blue' }]
    : [{ label: '研发', color: 'purple' }],
  updated: `今天 ${9 + index}:00`,
}))

const remoteData = Array.from({ length: 9 }, (_, index) => ({
  id: index + 1,
  name: `远程任务 ${index + 1}`,
  owner: index % 2 === 0 ? '林安' : '周舟',
  category: index % 3 === 0 ? 'design' : 'develop',
  description: index % 3 === 0 ? '设计体验与规范优化。' : '工程实现与性能优化。',
  tags: index % 3 === 0
    ? [{ label: '设计', color: 'blue' }]
    : [{ label: '研发', color: 'purple' }],
  updated: `今天 ${9 + (index % 5)}:00`,
}))

const params = reactive<{ category: string }>({ category: '' })
const requestStatus = ref('等待请求')

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const request: ProListRequest = async (requestParams) => {
  await delay(350)
  const filtered = remoteData.filter(item => !requestParams.category || item.category === requestParams.category)
  const start = (requestParams.current - 1) * requestParams.pageSize
  return {
    data: filtered.slice(start, start + requestParams.pageSize),
    total: filtered.length,
  }
}

function setCategory(category: string) {
  params.category = category
  requestStatus.value = `load：current=1, category=${category || 'all'}`
}
</script>

<template>
  <div class="pro-list-source-demo">
    <ProList
      title="本地模式"
      description="传入 data，组件按 pageSize 在本地切片分页。"
      :data="localData"
      :metas="metas"
      :initial-page-size="2"
    />

    <ProList
      title="请求模式"
      :description="`传入 request 与 params，按返回的 total 分页；${requestStatus}`"
      :request="request"
      :params="params"
      :metas="metas"
      :initial-page-size="3"
    >
      <template #toolbar>
        <Button
          size="sm"
          :type="params.category === '' ? 'primary' : 'secondary'"
          @click="setCategory('')"
        >
          全部
        </Button>
        <Button
          size="sm"
          :type="params.category === 'design' ? 'primary' : 'secondary'"
          @click="setCategory('design')"
        >
          设计
        </Button>
        <Button
          size="sm"
          :type="params.category === 'develop' ? 'primary' : 'secondary'"
          @click="setCategory('develop')"
        >
          研发
        </Button>
      </template>
    </ProList>
  </div>
</template>

<style scoped>
.pro-list-source-demo {
  display: grid;
  gap: 20px;
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
