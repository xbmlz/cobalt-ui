<script setup lang="ts">
import { Button, Form, FormItem, Input } from '@universe-ui/vue'
import { reactive } from 'vue'

const form = reactive({
  name: '林安',
  email: '',
})
</script>

<template>
  <div class="form-anatomy">
    <Form v-model="form">
      <FormItem
        prop="name"
        label="姓名"
        required
        info="用于在团队成员列表中展示。"
        help="已填写字段：默认展示帮助文本。"
      >
        <Input
          v-model="form.name"
          placeholder="请输入姓名"
        />
      </FormItem>
      <FormItem
        prop="email"
        label="邮箱"
        error
        message="邮箱不能为空，请填写有效邮箱地址。"
        help="有错误时，帮助文本会被错误文案替换。"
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
          保存
        </Button>
      </template>
    </Form>
    <p class="form-anatomy__hint">
      组成要素：字段标题 · 必填标识 · 信息提示 · 控件（已填写 / 未填写）· 帮助文本 · 错误文本 · 操作区
    </p>
  </div>
</template>

<style scoped>
.form-anatomy {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.form-anatomy :deep(.ud-form) {
  max-width: 480px;
}

.form-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
