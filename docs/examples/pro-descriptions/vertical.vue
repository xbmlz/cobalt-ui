<script setup lang="ts">
import type { ProDescriptionsItem } from '@universe-ui/pro'
import { ProDescriptions } from '@universe-ui/pro'
import { Tag } from '@universe-ui/vue'

const items: ProDescriptionsItem[] = [
  { key: 'name', label: '姓名' },
  { key: 'role', label: '岗位' },
  { key: 'level', label: '职级' },
  { key: 'status', label: '状态' },
  { key: 'skills', label: '技能标签', span: 2 },
  { key: 'languages', label: '使用语言', span: 2 },
]

const data = {
  name: '林安',
  role: '产品设计师',
  level: 'P6',
  status: '在职',
  skills: ['交互设计', '用户研究', '设计系统', '原型设计'],
  languages: '中文 / English',
}

function skillsOf(value: unknown) {
  return Array.isArray(value) ? value.map(String) : []
}
</script>

<template>
  <div class="pro-desc-vertical-demo">
    <ProDescriptions
      title="技能档案"
      description="纵向标签布局、四列栅格，以及自定义标签插槽。"
      :items="items"
      :data="data"
      :columns="4"
      layout="vertical"
    >
      <template #item-status="{ value }">
        <Tag
          size="sm"
          color="green"
        >
          {{ value }}
        </Tag>
      </template>
      <template #item-skills="{ value }">
        <div class="pro-desc-vertical-demo__tags">
          <Tag
            v-for="skill in skillsOf(value)"
            :key="skill"
            size="sm"
            color="blue"
          >
            {{ skill }}
          </Tag>
        </div>
      </template>
    </ProDescriptions>
  </div>
</template>

<style scoped>
.pro-desc-vertical-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-desc-vertical-demo__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
</style>
