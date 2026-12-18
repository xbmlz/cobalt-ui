<script setup lang="ts">
import type { ProDescriptionsItem, ProDescriptionsRequest } from '@universe-ui/pro'
import { ProDescriptions } from '@universe-ui/pro'
import { Button, Tag } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const params = reactive({ id: 1 })
const descriptionsRef = ref<{ refresh: () => void } | null>(null)

const items: ProDescriptionsItem[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'role', label: '岗位' },
  { key: 'status', label: '状态' },
  { key: 'email', label: '邮箱' },
  { key: 'joined', label: '入职日期', valueType: 'date' },
  { key: 'projects', label: '有在研项目', valueType: 'boolean' },
  { key: 'intro', label: '简介', span: 2 },
]

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const request: ProDescriptionsRequest = async (requestParams) => {
  await delay(350)
  if (Number(requestParams.id) === 1) {
    return {
      name: '林安',
      department: '设计部',
      role: '高级交互设计师',
      status: '在职',
      email: 'linan@example.com',
      joined: '2023-06-12',
      projects: true,
      intro: '负责企业协作产品的交互设计与设计规范建设。',
    }
  }
  return {
    name: '周舟',
    department: '研发部',
    role: '前端工程师',
    status: '试用',
    email: 'zhouzhou@example.com',
    joined: '2026-11-03',
    projects: false,
    intro: '参与 Pro 组件与表格性能优化。',
  }
}

function switchMember() {
  params.id = params.id === 1 ? 2 : 1
}

function reload() {
  descriptionsRef.value?.refresh()
}
</script>

<template>
  <div class="pro-desc-request-demo">
    <ProDescriptions
      ref="descriptionsRef"
      title="成员详情（异步）"
      description="切换成员会触发新请求并自动取消旧请求。"
      :items="items"
      :request="request"
      :params="params"
      :columns="2"
    >
      <template #extra>
        <Button
          size="sm"
          @click="switchMember"
        >
          切换成员
        </Button>
        <Button
          size="sm"
          type="text"
          @click="reload"
        >
          刷新
        </Button>
      </template>
      <template #item-status="{ value }">
        <Tag
          size="sm"
          :color="value === '在职' ? 'green' : 'orange'"
        >
          {{ value }}
        </Tag>
      </template>
    </ProDescriptions>
  </div>
</template>

<style scoped>
.pro-desc-request-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}
</style>
