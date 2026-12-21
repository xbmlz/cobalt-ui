<script setup lang="ts">
import { ProList } from '@universe-ui/pro'
import { Avatar, Button, Tag } from '@universe-ui/vue'
import { ref } from 'vue'

interface ListItem {
  id: number
  name: string
  owner: string
  desc: string
  updated: string
  pinned?: boolean
  status: string
  tags: { label: string; color?: 'blue' | 'green' | 'orange' | 'purple' }[]
}

const initialItems: ListItem[] = [
  {
    id: 1,
    name: '设计系统升级',
    owner: '林安',
    desc: '更新组件 Token、表单规范和 Pro 组件文档。',
    updated: '今天 10:30',
    pinned: true,
    status: '进行中',
    tags: [
      { label: '设计', color: 'blue' },
      { label: '进行中', color: 'green' },
    ],
  },
  {
    id: 2,
    name: '表格性能优化',
    owner: '周舟',
    desc: '优化大数据量下的固定列与滚动渲染。',
    updated: '今天 09:12',
    status: '待评审',
    tags: [
      { label: '研发', color: 'purple' },
      { label: '待评审', color: 'orange' },
    ],
  },
  {
    id: 3,
    name: '组件文档整理',
    owner: '陈默',
    desc: '补齐 API 表格与示例说明。',
    updated: '昨天 18:40',
    status: '进行中',
    tags: [{ label: '文档', color: 'blue' }],
  },
]

const items = ref<ListItem[]>([...initialItems])

function tagsOf(item: unknown) {
  return (item as ListItem).tags ?? []
}

function reset() {
  items.value = [...initialItems]
}
</script>

<template>
  <div class="pro-list-slots-demo">
    <ProList
      title="项目动态"
      description="通过区域插槽自定义头像、标题、描述、标签、额外信息和操作区，empty 插槽自定义空状态。"
      :data="items"
      :pagination="false"
    >
      <template #toolbar>
        <Button
          v-if="items.length"
          size="sm"
          @click="items = []"
        >
          清空列表
        </Button>
        <Button
          v-else
          size="sm"
          type="primary"
          @click="reset"
        >
          恢复数据
        </Button>
      </template>
      <template #avatar="{ item }">
        <Avatar
          :name="String(item.owner)"
          size="32"
        />
      </template>
      <template #title="{ item }">
        <span class="pro-list-slots-demo__name">{{ item.name }}</span>
        <Tag
          v-if="item.pinned"
          size="sm"
          color="blue"
        >
          置顶
        </Tag>
      </template>
      <template #subtitle="{ item }">
        负责人：{{ item.owner }}
      </template>
      <template #description="{ item }">
        {{ item.desc }}
      </template>
      <template #tags="{ item }">
        <Tag
          v-for="tag in tagsOf(item)"
          :key="tag.label"
          size="sm"
          :color="tag.color"
        >
          {{ tag.label }}
        </Tag>
      </template>
      <template #extra="{ item }">
        {{ item.updated }}
      </template>
      <template #content="{ item }">
        <span class="pro-list-slots-demo__meta">
          编号 #{{ item.id }} · 状态：{{ item.status }}
        </span>
      </template>
      <template #actions="{ item }">
        <Button
          size="sm"
          type="text"
        >
          详情 {{ item.id }}
        </Button>
        <Button
          size="sm"
          type="text"
        >
          编辑
        </Button>
      </template>
      <template #empty>
        <div class="pro-list-slots-demo__empty">
          <span>暂无项目动态</span>
          <Button
            size="sm"
            type="text"
            @click="reset"
          >
            恢复示例数据
          </Button>
        </div>
      </template>
    </ProList>
  </div>
</template>

<style scoped>
.pro-list-slots-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-list-slots-demo__name {
  color: var(--ud-color-text);
  font-weight: 600;
}

.pro-list-slots-demo__meta {
  color: var(--ud-color-text-secondary);
  font-size: 12px;
}

.pro-list-slots-demo__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 12px;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
}
</style>
