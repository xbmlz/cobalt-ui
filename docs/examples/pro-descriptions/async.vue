<script setup lang="ts">
import type { ProDescriptionsItem, ProDescriptionsRequest } from '@universe-ui/pro'
import { ProDescriptions } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const params = reactive({
  id: 1,
  fail: false,
})

const descriptionsRef = ref<{ refresh: () => void } | null>(null)
const eventText = ref('等待请求')

const items: ProDescriptionsItem[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
  { key: 'role', label: '岗位' },
  { key: 'email', label: '邮箱' },
  { key: 'joined', label: '入职日期', valueType: 'date' },
  { key: 'intro', label: '简介', span: 2 },
]

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const request: ProDescriptionsRequest = async (requestParams) => {
  await delay(400)
  if (requestParams.fail)
    throw new Error('成员详情加载失败，请稍后重试')
  if (Number(requestParams.id) === 1) {
    return {
      name: '林安',
      department: '设计部',
      role: '高级交互设计师',
      email: 'linan@example.com',
      joined: '2023-06-12',
      intro: '负责企业协作产品的交互设计与设计规范建设。',
    }
  }
  return {
    name: '周舟',
    department: '研发部',
    role: '前端工程师',
    email: 'zhouzhou@example.com',
    joined: '2026-11-03',
    intro: '参与 Pro 组件与表格性能优化。',
  }
}

function onLoad() {
  eventText.value = 'load：请求即将发出'
}

function onSuccess() {
  eventText.value = 'success：请求成功'
}

function onError(error: unknown) {
  eventText.value = `error：${error instanceof Error ? error.message : String(error)}`
}
</script>

<template>
  <div class="pro-desc-async-demo">
    <ProDescriptions
      ref="descriptionsRef"
      title="成员详情（异步）"
      description="params 变化或调用 refresh() 会重新请求，失败时在详情区域展示错误信息。"
      :items="items"
      :request="request"
      :params="params"
      :columns="2"
      @load="onLoad"
      @success="onSuccess"
      @error="onError"
    >
      <template #extra>
        <Button
          size="sm"
          @click="params.id = params.id === 1 ? 2 : 1"
        >
          切换成员
        </Button>
        <Button
          size="sm"
          @click="params.fail = !params.fail"
        >
          {{ params.fail ? '恢复成功' : '模拟失败' }}
        </Button>
        <Button
          size="sm"
          type="text"
          @click="descriptionsRef?.refresh()"
        >
          刷新
        </Button>
      </template>
    </ProDescriptions>
    <p class="pro-desc-async-demo__event">
      最近事件：{{ eventText }}
    </p>
  </div>
</template>

<style scoped>
.pro-desc-async-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-desc-async-demo__event {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
}
</style>
