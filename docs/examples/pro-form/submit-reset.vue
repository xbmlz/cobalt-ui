<script setup lang="ts">
import type { ProFormField, ProFormSubmitHandler } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'
import { Button } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const model = reactive<Record<string, unknown>>({
  name: '林安',
  budget: 5000,
  simulateError: false,
})

const fields: ProFormField[] = [
  {
    name: 'name',
    label: '姓名',
    required: true,
    placeholder: '请输入姓名',
    rules: { required: true, message: '请输入姓名' },
  },
  {
    name: 'budget',
    label: '月度预算',
    type: 'number',
    min: 0,
    step: 500,
    placeholder: '请输入预算',
  },
  {
    name: 'simulateError',
    label: '模拟提交失败',
    type: 'switch',
  },
]

const formRef = ref<{
  validate: () => Promise<boolean>
  reset: () => void
} | null>(null)

const status = ref('尚未提交')
const errorText = ref('')
let submitCount = 0

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const save: ProFormSubmitHandler = async (values) => {
  await delay(700)
  if (values.simulateError)
    throw new Error('服务暂时不可用，请稍后重试')
}

function onSubmit(values: Record<string, unknown>) {
  submitCount += 1
  errorText.value = ''
  status.value = `第 ${submitCount} 次提交成功：${String(values.name)} / 预算 ${String(values.budget)}`
}

function onError(error: unknown) {
  status.value = '提交失败，未触发 submit 事件'
  errorText.value = error instanceof Error ? error.message : String(error)
}

function onReset() {
  errorText.value = ''
  status.value = 'reset：已恢复挂载时的值'
}

async function validate() {
  const valid = Boolean(await formRef.value?.validate())
  status.value = valid ? 'validate：校验通过' : 'validate：校验未通过'
}
</script>

<template>
  <div class="pro-form-submit-demo">
    <ProForm
      ref="formRef"
      v-model="model"
      title="提交与重置"
      description="submit 返回 Promise 时显示 loading 并禁用重置；抛错触发 error，重置恢复挂载时的值。"
      :fields="fields"
      :submit="save"
      @submit="onSubmit"
      @error="onError"
      @reset="onReset"
    />
    <div class="pro-form-submit-demo__bar">
      <Button
        size="sm"
        @click="validate"
      >
        调用 validate()
      </Button>
      <Button
        size="sm"
        type="text"
        @click="formRef?.reset()"
      >
        调用 reset()
      </Button>
      <span class="pro-form-submit-demo__status">{{ status }}</span>
    </div>
    <p
      v-if="errorText"
      class="pro-form-submit-demo__error"
      role="alert"
    >
      {{ errorText }}
    </p>
  </div>
</template>

<style scoped>
.pro-form-submit-demo {
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.pro-form-submit-demo__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
}

.pro-form-submit-demo__status {
  color: var(--ud-color-text-secondary);
  font-size: 13px;
}

.pro-form-submit-demo__error {
  margin: 12px 0 0;
  color: var(--ud-color-danger-text);
  font-size: 13px;
}
</style>
