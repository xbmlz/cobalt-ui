<script setup lang="ts">
import type { ProFormField } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'
import { Button, Switch } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const model = reactive<Record<string, unknown>>({
  title: '',
  priority: 'normal',
  notify: true,
  remark: '',
})

const priorities = [
  { value: 'low', label: '低' },
  { value: 'normal', label: '中' },
  { value: 'high', label: '高' },
]

const fields: ProFormField[] = [
  {
    name: 'title',
    label: '任务标题',
    required: true,
    placeholder: '请输入任务标题',
    rules: { required: true, message: '请输入任务标题' },
  },
  {
    name: 'priority',
    label: '优先级',
    type: 'slot',
    rules: { required: true, message: '请选择优先级' },
  },
  {
    name: 'notify',
    label: '开启通知',
    type: 'slot',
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
      submitted.value = `已提交：${String(values.title)} / 优先级 ${String(values.priority)} / 通知${values.notify ? '开启' : '关闭'}`
      resolve()
    }, 400)
  })
}
</script>

<template>
  <div class="pro-form-custom-demo">
    <ProForm
      v-model="model"
      title="新建任务"
      description="type 为 slot 的字段由 #field-{name} 插槽接管，#actions 插槽替换默认操作区。"
      :fields="fields"
      :submit="save"
      @reset="submitted = ''"
    >
      <template #field-priority="{ field, value, setValue }">
        <div
          class="pro-form-custom-demo__picker"
          role="group"
          :aria-label="`选择${field.label}`"
        >
          <Button
            v-for="option in priorities"
            :key="option.value"
            size="sm"
            :type="value === option.value ? 'primary' : 'secondary'"
            @click="setValue(option.value)"
          >
            {{ option.label }}
          </Button>
        </div>
      </template>
      <template #field-notify="{ value, setValue }">
        <Switch
          :model-value="Boolean(value)"
          @update:model-value="setValue"
        />
      </template>
      <template #actions="{ loading, reset }">
        <Button
          type="primary"
          html-type="submit"
          :loading="loading"
        >
          创建任务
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
      class="pro-form-custom-demo__result"
    >
      {{ submitted }}
    </p>
  </div>
</template>

<style scoped>
.pro-form-custom-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-form-custom-demo__picker {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pro-form-custom-demo__result {
  margin: 16px 0 0;
  color: var(--ud-color-success-text);
  font-size: 14px;
}
</style>
