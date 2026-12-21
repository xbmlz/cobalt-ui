<script setup lang="ts">
import type { ProFormField } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const model = reactive<Record<string, unknown>>({
  project: '',
  owner: 'design',
  priority: 'normal',
  date: '',
  description: '',
})

const layout = ref<'vertical' | 'horizontal'>('horizontal')
const columns = ref<2 | 3>(3)
const submitted = ref('')

const fields: ProFormField[] = [
  {
    name: 'project',
    label: '项目名称',
    required: true,
    placeholder: '请输入项目名称',
    rules: { required: true, message: '请输入项目名称' },
  },
  {
    name: 'owner',
    label: '负责人',
    type: 'select',
    options: [
      { value: 'design', label: '林安' },
      { value: 'engineer', label: '周舟' },
      { value: 'market', label: '陈默' },
    ],
  },
  {
    name: 'priority',
    label: '优先级',
    type: 'select',
    options: [
      { value: 'normal', label: '普通' },
      { value: 'high', label: '高' },
      { value: 'urgent', label: '紧急' },
    ],
  },
  {
    name: 'date',
    label: '计划日期',
    type: 'date',
  },
  {
    name: 'description',
    label: '项目描述',
    type: 'textarea',
    span: 2,
    placeholder: '补充项目目标与范围',
  },
]
</script>

<template>
  <div class="pro-form-layout-demo">
    <div class="pro-form-layout-demo__controls">
      <Button
        size="sm"
        :type="layout === 'horizontal' ? 'primary' : 'secondary'"
        @click="layout = 'horizontal'"
      >
        水平布局
      </Button>
      <Button
        size="sm"
        :type="layout === 'vertical' ? 'primary' : 'secondary'"
        @click="layout = 'vertical'"
      >
        垂直布局
      </Button>
      <Button
        size="sm"
        :type="columns === 3 ? 'primary' : 'secondary'"
        @click="columns = 3"
      >
        3 列
      </Button>
      <Button
        size="sm"
        :type="columns === 2 ? 'primary' : 'secondary'"
        @click="columns = 2"
      >
        2 列
      </Button>
    </div>
    <ProForm
      v-model="model"
      title="项目信息"
      :description="`${layout === 'horizontal' ? '水平' : '垂直'}布局 · ${columns} 列栅格 · 紧凑间距 · 窄屏自动折叠为单列`"
      :fields="fields"
      :layout="layout"
      :columns="columns"
      gap="compact"
      label-width="96px"
      responsive
      @submit="values => submitted = `已提交：${String(values.project)}`"
      @reset="submitted = ''"
    />
    <p
      v-if="submitted"
      class="pro-form-layout-demo__result"
    >
      {{ submitted }}
    </p>
  </div>
</template>

<style scoped>
.pro-form-layout-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-form-layout-demo__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.pro-form-layout-demo__result {
  margin: 16px 0 0;
  color: var(--ud-color-success-text);
  font-size: 14px;
}
</style>
