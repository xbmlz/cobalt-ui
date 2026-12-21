<script setup lang="ts">
import type { FormRules } from '@universe-ui/vue'
import { Button, Form, FormItem, Input } from '@universe-ui/vue'
import { reactive } from 'vue'

const rules: FormRules = {
  email: [
    { required: true, message: '请输入邮箱地址' },
    { pattern: /^[\w.-]+@[\w.-]+\.\w+$/, message: '请输入有效邮箱，例如 name@company.com' },
  ],
}

const form = reactive({
  email: '',
})
</script>

<template>
  <div class="form-a11y">
    <Form
      v-model="form"
      :rules="rules"
      validate-trigger="blur"
      gap="compact"
    >
      <FormItem
        prop="email"
        label="邮箱"
        help="失焦后会校验必填与格式；错误时控件显示错误边框并设置 aria-invalid。"
      >
        <Input
          v-model="form.email"
          placeholder="name@company.com"
        />
      </FormItem>
      <template #actions>
        <Button
          type="primary"
          html-type="submit"
        >
          提交
        </Button>
      </template>
    </Form>
    <p class="form-a11y__hint">
      字段标题通过 label 关联控件；必填星号对辅助技术隐藏；错误文案使用 role="alert" 在原位提示。
    </p>
  </div>
</template>

<style scoped>
.form-a11y {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.form-a11y :deep(.ud-form) {
  max-width: 480px;
}

.form-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
