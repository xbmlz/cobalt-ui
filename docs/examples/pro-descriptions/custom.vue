<script setup lang="ts">
import type { ProDescriptionsItem } from '@universe-ui/pro'
import { ProDescriptions } from '@universe-ui/pro'
import { Avatar, Button, Tag } from '@universe-ui/vue'

const items: ProDescriptionsItem[] = [
  { key: 'name', label: '成员' },
  { key: 'status', label: '状态' },
  { key: 'skills', label: '技能标签', span: 2 },
  { key: 'bio', label: '个人简介', span: 2 },
]

const data = {
  name: '林安',
  role: '产品设计师',
  status: '在职',
  skills: ['交互设计', '用户研究', '设计系统'],
  bio: '负责企业协作产品的体验设计与规范建设。',
}

function skillsOf(value: unknown) {
  return Array.isArray(value) ? value.map(String) : []
}
</script>

<template>
  <div class="pro-desc-custom-demo">
    <ProDescriptions
      title="成员档案"
      description="通过 #item-{key} 插槽替换字段内容，extra 插槽放置操作按钮。"
      :items="items"
      :data="data"
      :columns="2"
      bordered
    >
      <template #extra>
        <Button
          size="sm"
          type="text"
        >
          编辑资料
        </Button>
      </template>
      <template #item-name="{ value, data: row, index }">
        <div class="pro-desc-custom-demo__member">
          <Avatar
            :name="String(value)"
            size="32"
          />
          <div>
            <div class="pro-desc-custom-demo__name">
              {{ value }}
              <span class="pro-desc-custom-demo__index">#{{ index + 1 }}</span>
            </div>
            <div class="pro-desc-custom-demo__role">
              {{ row.role }}
            </div>
          </div>
        </div>
      </template>
      <template #item-status="{ value }">
        <Tag
          size="sm"
          color="green"
        >
          {{ value }}
        </Tag>
      </template>
      <template #item-skills="{ value }">
        <div class="pro-desc-custom-demo__tags">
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
.pro-desc-custom-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-desc-custom-demo__member {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pro-desc-custom-demo__name {
  color: var(--ud-color-text);
  font-weight: 600;
}

.pro-desc-custom-demo__index {
  margin-left: 4px;
  color: var(--ud-color-text-secondary);
  font-size: 12px;
  font-weight: 400;
}

.pro-desc-custom-demo__role {
  color: var(--ud-color-text-secondary);
  font-size: 12px;
}

.pro-desc-custom-demo__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
</style>
