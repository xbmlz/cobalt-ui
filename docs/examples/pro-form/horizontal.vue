<script setup lang="ts">
import type { ProFormField } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'
import { Button, Select } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const model = reactive<Record<string, unknown>>({
  name: '',
  department: 'design',
  priority: 'normal',
  remark: '',
})

const priorityOptions = [
  { value: 'normal', label: '普通' },
  { value: 'high', label: '高' },
  { value: 'urgent', label: '紧急' },
]

const fields: ProFormField[] = [
  {
    name: 'name',
    label: '联系人',
    rules: { required: true, message: '请输入联系人' },
    placeholder: '请输入联系人',
  },
  {
    name: 'department',
    label: '部门',
    type: 'select',
    options: [
      { value: 'design', label: '设计' },
      { value: 'engineer', label: '研发' },
      { value: 'market', label: '市场' },
    ],
  },
  {
    name: 'priority',
    label: '优先级',
    type: 'slot',
    rules: { required: true, message: '请选择优先级' },
  },
  {
    name: 'remark',
    label: '备注',
    type: 'textarea',
    span: 2,
    placeholder: '补充说明',
  },
]

const submitted = ref('')

function save(values: Record<string, unknown>) {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      submitted.value = `已提交：${String(values.name)}（${String(values.priority)}）`
      resolve()
    }, 300)
  })
}
</script>

<template>
  <div class="pro-form-horizontal-demo">
    <ProForm
      v-model="model"
      title="提交需求"
      description="水平布局、自定义字段插槽和自定义操作区。"
      :fields="fields"
      layout="horizontal"
      :columns="2"
      label-width="84px"
      :submit="save"
      @reset="submitted = ''"
    >
      <template #field-priority="{ value, setValue }">
        <Select
          :model-value="String(value ?? '')"
          :options="priorityOptions"
          @update:model-value="setValue"
        />
      </template>
      <template #actions="{ loading, reset }">
        <Button
          type="primary"
          html-type="submit"
          :loading="loading"
        >
          提交需求
        </Button>
        <Button
          type="secondary"
          :disabled="loading"
          @click="reset"
        >
          清空
        </Button>
      </template>
    </ProForm>
    <p
      v-if="submitted"
      class="pro-form-horizontal-demo__success"
    >
      {{ submitted }}
    </p>
  </div>
</template>

<style scoped>
.pro-form-horizontal-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-form-horizontal-demo__success {
  margin: 16px 0 0;
  color: var(--ud-color-success-text);
  font-size: 14px;
}
</style>
