<script setup lang="ts">
import type { DatePickerValue, FormErrors, FormGap, FormLayout, FormValidateTrigger, InputSize } from '@universe-ui/vue'
import type { ProFormField, ProFormSubmitHandler } from './types'
import { Button, DatePicker, Form, FormItem, Input, InputArea, InputNumber, Select, Switch } from '@universe-ui/vue'
import { computed, ref, useSlots, useTemplateRef, watch } from 'vue'

interface FormInstance {
  validate: () => Promise<boolean>
  clearValidate: (prop?: string) => void
  resetFields: () => void
}

const props = withDefaults(defineProps<{
  fields: ProFormField[]
  columns?: 1 | 2 | 3 | 4
  layout?: FormLayout
  size?: InputSize
  disabled?: boolean
  responsive?: boolean
  gap?: FormGap
  validateTrigger?: FormValidateTrigger
  labelWidth?: string | number
  scrollToError?: boolean
  title?: string
  description?: string
  submitText?: string
  resetText?: string
  showSubmit?: boolean
  showReset?: boolean
  loading?: boolean
  submit?: ProFormSubmitHandler
}>(), {
  columns: 2,
  layout: 'vertical',
  disabled: false,
  responsive: true,
  gap: 'default',
  validateTrigger: 'blur',
  labelWidth: '120px',
  scrollToError: false,
  submitText: '提交',
  resetText: '重置',
  showSubmit: true,
  showReset: true,
  loading: false,
})

const emit = defineEmits<{
  submit: [values: Record<string, unknown>]
  reset: [values: Record<string, unknown>]
  invalid: [errors: FormErrors]
  error: [error: unknown]
}>()

const values = defineModel<Record<string, unknown>>('modelValue', {
  default: () => ({}),
})

const form = useTemplateRef<FormInstance>('form')
const slots = useSlots()
const submitting = ref(false)
const busy = computed(() => props.loading || submitting.value)
const showActions = computed(() => props.showSubmit || props.showReset || Boolean(slots.actions))

function defaultValue(field: ProFormField) {
  if (field.defaultValue !== undefined)
    return field.defaultValue
  if (field.type === 'number' || field.type === 'date' || field.type === 'select') {
    return field.multiple
      ? []
      : null
  }
  if (field.type === 'switch')
    return false
  return ''
}

function writeValues(next: Record<string, unknown>) {
  const current = values.value
  if (current && typeof current === 'object' && current !== next) {
    for (const key of Object.keys(current)) {
      if (!(key in next))
        delete current[key]
    }
    Object.assign(current, next)
  }
  values.value = next
}

watch(() => props.fields, (fields) => {
  const next = { ...values.value }
  let changed = false
  for (const field of fields) {
    if (!(field.name in next)) {
      next[field.name] = defaultValue(field)
      changed = true
    }
  }
  if (changed)
    writeValues(next)
}, { immediate: true, deep: true })

const initialValues = JSON.parse(JSON.stringify(values.value)) as Record<string, unknown>

function isFieldVisible(field: ProFormField) {
  const visible = field.visible
  return typeof visible === 'function'
    ? visible(values.value)
    : visible !== false
}

function fieldDisabled(field: ProFormField) {
  const disabled = field.disabled
  return typeof disabled === 'function'
    ? disabled(values.value)
    : Boolean(disabled)
}

function fieldOptions(field: ProFormField) {
  const options = field.options
  return typeof options === 'function'
    ? options(values.value)
    : options ?? []
}

const visibleFields = computed(() => props.fields.filter(isFieldVisible))
const visibleFieldNames = computed(() => visibleFields.value.map(field => field.name))

watch(visibleFieldNames, (next, previous) => {
  if (!previous)
    return
  const hidden = props.fields.filter(field => previous.includes(field.name)
    && !next.includes(field.name)
    && field.clearOnHide !== false)
  if (!hidden.length)
    return
  const nextValues = { ...values.value }
  let changed = false
  for (const field of hidden) {
    const empty = defaultValue(field)
    if (nextValues[field.name] !== empty) {
      nextValues[field.name] = empty
      changed = true
    }
  }
  if (changed)
    writeValues(nextValues)
})

function setValue(name: string, value: unknown) {
  writeValues({
    ...values.value,
    [name]: value,
  })
}

function textValue(name: string) {
  const value = values.value[name]
  return value == null
    ? ''
    : String(value)
}

function numberValue(name: string) {
  const value = values.value[name]
  return typeof value === 'number'
    ? value
    : null
}

function booleanValue(name: string) {
  return Boolean(values.value[name])
}

function selectValue(name: string, multiple?: boolean) {
  const value = values.value[name]
  if (multiple) {
    return Array.isArray(value)
      ? value as string[]
      : []
  }
  return typeof value === 'string'
    ? value
    : null
}

function dateValue(name: string) {
  const value = values.value[name]
  if (typeof value === 'string' || Array.isArray(value))
    return value as DatePickerValue
  return null
}

async function runSubmit(payload: Record<string, unknown>) {
  if (props.submit) {
    submitting.value = true
    try {
      const result = await props.submit(payload)
      if (result === false)
        return
    }
    catch (error) {
      emit('error', error)
      return
    }
    finally {
      submitting.value = false
    }
  }
  emit('submit', payload)
}

function onFormSubmit(payload: Record<string, unknown>) {
  void runSubmit(payload)
}

async function submit() {
  const valid = await form.value?.validate()
  if (!valid)
    return false
  await runSubmit({ ...values.value })
  return true
}

function reset() {
  form.value?.resetFields()
  writeValues(JSON.parse(JSON.stringify(initialValues)) as Record<string, unknown>)
  emit('reset', { ...values.value })
}

function clearValidate(prop?: string) {
  form.value?.clearValidate(prop)
}

defineExpose({
  clearValidate,
  form,
  reset,
  submit,
  validate: () => form.value?.validate(),
  values,
})
</script>

<template>
  <section class="ud-pro-form">
    <header
      v-if="title || description"
      class="ud-pro-form__header"
    >
      <h2
        v-if="title"
        class="ud-pro-form__title"
      >
        {{ title }}
      </h2>
      <p
        v-if="description"
        class="ud-pro-form__description"
      >
        {{ description }}
      </p>
    </header>

    <Form
      ref="form"
      v-model="values"
      :columns="columns"
      :layout="layout"
      :size="size"
      :disabled="disabled"
      :responsive="responsive"
      :gap="gap"
      :validate-trigger="validateTrigger"
      :label-width="labelWidth"
      :scroll-to-error="scrollToError"
      @submit="onFormSubmit"
      @invalid="errors => emit('invalid', errors)"
    >
      <FormItem
        v-for="field in visibleFields"
        :key="field.name"
        :prop="field.name"
        :label="field.label"
        :required="field.required"
        :help="field.help"
        :info="field.info"
        :span="field.span"
        :rules="field.rules"
      >
        <slot
          :name="`field-${field.name}`"
          :field="field"
          :value="values[field.name]"
          :set-value="value => setValue(field.name, value)"
        >
          <InputArea
            v-if="field.type === 'textarea'"
            :model-value="textValue(field.name)"
            :placeholder="field.placeholder ?? `请输入${field.label}`"
            :disabled="fieldDisabled(field)"
            :autosize="false"
            @update:model-value="value => setValue(field.name, value)"
          />
          <InputNumber
            v-else-if="field.type === 'number'"
            :model-value="numberValue(field.name)"
            :min="field.min"
            :max="field.max"
            :step="field.step"
            :placeholder="field.placeholder ?? `请输入${field.label}`"
            :disabled="fieldDisabled(field)"
            @update:model-value="value => setValue(field.name, value)"
          />
          <Select
            v-else-if="field.type === 'select'"
            :model-value="selectValue(field.name, field.multiple)"
            :options="fieldOptions(field)"
            :multiple="field.multiple"
            :placeholder="field.placeholder ?? `请选择${field.label}`"
            :disabled="fieldDisabled(field)"
            :clearable="field.clearable ?? true"
            @update:model-value="value => setValue(field.name, value)"
          />
          <Switch
            v-else-if="field.type === 'switch'"
            :model-value="booleanValue(field.name)"
            :disabled="fieldDisabled(field)"
            @update:model-value="value => setValue(field.name, value)"
          />
          <DatePicker
            v-else-if="field.type === 'date'"
            :model-value="dateValue(field.name)"
            :type="field.dateType ?? 'date'"
            :placeholder="field.placeholder"
            :disabled="fieldDisabled(field)"
            :clearable="field.clearable ?? true"
            @update:model-value="value => setValue(field.name, value)"
          />
          <Input
            v-else-if="field.type !== 'slot'"
            :model-value="textValue(field.name)"
            :placeholder="field.placeholder ?? `请输入${field.label}`"
            :disabled="fieldDisabled(field)"
            :clearable="field.clearable"
            @update:model-value="value => setValue(field.name, value)"
          />
        </slot>
      </FormItem>

      <template
        v-if="showActions"
        #actions
      >
        <slot
          name="actions"
          :loading="busy"
          :submit="submit"
          :reset="reset"
        >
          <Button
            v-if="showSubmit"
            type="primary"
            html-type="submit"
            :loading="busy"
          >
            {{ submitText }}
          </Button>
          <Button
            v-if="showReset"
            type="secondary"
            :disabled="busy"
            @click="reset"
          >
            {{ resetText }}
          </Button>
        </slot>
      </template>
    </Form>
  </section>
</template>
