<script setup lang="ts">
import type { FormRules } from '@universe-ui/vue'
import { Button, Form, FormItem, Input } from '@universe-ui/vue'
import { reactive, ref } from 'vue'

const rules: FormRules = {
  name: [{ required: true, message: '请输入名称' }],
}

const small = reactive({ name: '列表项' })
const medium = reactive({ name: '列表项' })
const large = reactive({ name: '列表项' })

const sizes = [
  { key: 'sm', label: 'Small · 28px', model: small },
  { key: 'md', label: 'Medium · 32px', model: medium },
  { key: 'lg', label: 'Large · 40px', model: large },
] as const

const errorName = ref('')
</script>

<template>
  <div class="form-style-size">
    <div class="form-style-size__grid">
      <section
        v-for="item in sizes"
        :key="item.key"
        class="form-style-size__item"
      >
        <p class="form-style-size__caption">
          {{ item.label }}
        </p>
        <Form
          v-model="item.model"
          :rules="rules"
          layout="horizontal"
          :size="item.key"
          :label-width="120"
        >
          <FormItem
            prop="name"
            label="字段标题"
            help="与 Input / Select 尺寸对齐"
          >
            <Input
              v-model="item.model.name"
              placeholder="请输入名称"
            />
          </FormItem>
          <template #actions>
            <Button
              type="primary"
              html-type="submit"
              :size="item.key"
            >
              提交
            </Button>
          </template>
        </Form>
      </section>
    </div>

    <section class="form-style-size__item">
      <p class="form-style-size__caption">
        错误文案在字段下方 2px 原位展示，并撑开当前栅格行
      </p>
      <Form
        layout="horizontal"
        :label-width="120"
      >
        <FormItem
          prop="name"
          label="字段标题"
          error
          message="名称不能为空"
        >
          <Input
            v-model="errorName"
            placeholder="请输入名称"
          />
        </FormItem>
      </Form>
    </section>

    <p class="form-style-size__hint">
      横向布局标题列宽默认 120px、右对齐，标题与字段间距 6px；字段尺寸与 Input / Select 对齐：
      sm 28px、md 32px、lg 40px。
    </p>
  </div>
</template>

<style scoped>
.form-style-size {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 620px;
}

.form-style-size__grid {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-style-size__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.form-style-size__caption {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.form-style-size__hint {
  margin: 0;
  color: var(--ud-color-text-placeholder);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
