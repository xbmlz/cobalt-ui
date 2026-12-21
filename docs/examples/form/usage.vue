<script setup lang="ts">
import type { FormRules } from '@universe-ui/vue'
import { Button, Form, FormItem, Input } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const rules: FormRules = {
  name: [
    { required: true, message: '请输入项目名称' },
  ],
  owner: [
    { required: true, message: '请输入负责人姓名' },
  ],
}

const form = reactive({
  name: '',
  owner: '',
})
const submitted = ref(false)
</script>

<template>
  <div class="form-usage">
    <Form
      v-model="form"
      :rules="rules"
      @submit="submitted = true"
    >
      <FormItem
        prop="name"
        label="项目名称"
        help="名称将展示在项目列表和搜索结果的标题中。"
        info="最多 30 个字符，创建后仍可修改。"
      >
        <Input
          v-model="form.name"
          placeholder="请输入项目名称"
        />
      </FormItem>
      <FormItem
        prop="owner"
        label="负责人"
        help="负责人会收到项目通知与权限申请。"
      >
        <Input
          v-model="form.owner"
          placeholder="请输入负责人姓名"
        />
      </FormItem>
      <template #actions>
        <Button
          type="primary"
          html-type="submit"
        >
          创建项目
        </Button>
      </template>
    </Form>
    <p
      v-if="submitted"
      class="form-usage__success"
    >
      表单已提交。
    </p>
  </div>
</template>

<style scoped>
.form-usage {
  box-sizing: border-box;
  width: 100%;
}

.form-usage :deep(.ud-form) {
  max-width: 480px;
}

.form-usage__success {
  margin: 12px 0 0;
  color: var(--ud-color-success-text);
  font-size: var(--ud-font-size-body-sm);
}
</style>
