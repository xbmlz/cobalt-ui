<script setup lang="ts">
import type { FormRules } from '@universe-ui/vue'
import { Button, Form, FormItem, Input, InputArea, Select } from '@universe-ui/vue'
import { reactive, ref } from 'vue'
import { departments } from './rules'

const rules: FormRules = {
  name: [
    { required: true, message: '请输入项目名称' },
  ],
  email: [
    { required: true, message: '请输入邮箱' },
    { pattern: /^[\w.-]+@[\w.-]+\.\w+$/, message: '请输入有效邮箱' },
  ],
}

const formRef = ref<InstanceType<typeof Form> | null>(null)
const form = reactive({
  name: '',
  email: '',
  department: '',
  notes: '',
})
const submitted = ref(false)

function onSubmit() {
  submitted.value = true
}
</script>

<template>
  <div class="form-scope">
    <Form
      ref="formRef"
      v-model="form"
      :rules="rules"
      :columns="2"
      size="sm"
      gap="compact"
      @submit="onSubmit"
    >
      <FormItem
        prop="name"
        label="项目名称"
        help="必填字段自动显示星号。"
      >
        <Input
          v-model="form.name"
          placeholder="请输入项目名称"
        />
      </FormItem>
      <FormItem
        prop="email"
        label="通知邮箱"
        info="仅在项目状态变化时发送提醒。"
      >
        <Input
          v-model="form.email"
          placeholder="name@company.com"
        />
      </FormItem>
      <FormItem
        prop="department"
        label="所属部门"
      >
        <Select
          v-model="form.department"
          :options="departments"
          placeholder="请选择部门"
          clearable
        />
      </FormItem>
      <FormItem
        prop="notes"
        label="备注"
        :span="2"
      >
        <InputArea
          v-model="form.notes"
          :maxlength="200"
          placeholder="补充说明"
        />
      </FormItem>
      <template #actions>
        <Button
          type="primary"
          html-type="submit"
        >
          提交
        </Button>
        <Button @click="formRef?.resetFields()">
          重置
        </Button>
      </template>
    </Form>
    <p class="form-scope__hint">
      {{ submitted ? '校验通过后触发 submit。' : '双列栅格、跨列、字段尺寸、required / pattern 规则与暴露方法。' }}
    </p>
  </div>
</template>

<style scoped>
.form-scope {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.form-scope :deep(.ud-form) {
  max-width: 680px;
}

.form-scope__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
