<script setup lang="ts">
import type { ProDescriptionsItem, ProDescriptionsRequest } from './types'
import { Spin, Tag } from '@universe-ui/vue'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useSlots, watch } from 'vue'

const props = withDefaults(defineProps<{
  items: ProDescriptionsItem[]
  data?: Record<string, unknown>
  request?: ProDescriptionsRequest
  params?: Record<string, unknown>
  columns?: 1 | 2 | 3 | 4
  layout?: 'horizontal' | 'vertical'
  bordered?: boolean
  responsive?: boolean
  labelWidth?: string | number
  title?: string
  description?: string
  emptyText?: string
}>(), {
  columns: 3,
  layout: 'horizontal',
  bordered: false,
  responsive: true,
  labelWidth: '96px',
  emptyText: '-',
})

const emit = defineEmits<{
  load: [params: Record<string, unknown>]
  success: [data: Record<string, unknown>]
  error: [error: unknown]
}>()

const slots = useSlots()
const remoteData = shallowRef<Record<string, unknown>>({})
const loading = ref(false)
const error = ref('')
let requestSequence = 0
let activeController: AbortController | undefined

const dataSource = computed<Record<string, unknown>>(() => props.request
  ? remoteData.value
  : props.data ?? {})

const rootStyle = computed<Record<string, string>>(() => ({
  '--ud-pro-desc-columns': String(props.columns),
  '--ud-pro-desc-label-width': typeof props.labelWidth === 'number'
    ? `${props.labelWidth}px`
    : props.labelWidth,
}))

function valueOf(item: ProDescriptionsItem) {
  return item.value !== undefined
    ? item.value
    : dataSource.value[item.key]
}

function isBlank(value: unknown) {
  return value == null || value === '' || (Array.isArray(value) && value.length === 0)
}

function formatValue(item: ProDescriptionsItem, value: unknown, index: number) {
  if (item.formatter)
    return item.formatter(value, dataSource.value, index)
  if (item.valueType === 'money' && Number.isFinite(Number(value)))
    return new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(Number(value))
  if (item.valueType === 'date' && value)
    return new Intl.DateTimeFormat('zh-CN').format(new Date(String(value)))
  if (item.valueType === 'boolean')
    return value ? '是' : '否'
  return String(value)
}

function tagColorOf(item: ProDescriptionsItem, value: unknown, index: number) {
  return typeof item.tagColor === 'function'
    ? item.tagColor(value, dataSource.value, index)
    : item.tagColor
}

function spanOf(item: ProDescriptionsItem) {
  return Math.min(Math.max(1, item.span ?? 1), props.columns)
}

async function load() {
  if (!props.request) {
    loading.value = false
    error.value = ''
    return
  }
  activeController?.abort()
  const controller = new AbortController()
  activeController = controller
  const sequence = ++requestSequence
  loading.value = true
  error.value = ''
  emit('load', {
    ...(props.params ?? {}),
  })
  try {
    const response = await props.request({
      ...(props.params ?? {}),
      signal: controller.signal,
    })
    if (sequence !== requestSequence || controller.signal.aborted)
      return
    remoteData.value = response ?? {}
    emit('success', response ?? {})
  }
  catch (cause) {
    if (sequence !== requestSequence || controller.signal.aborted)
      return
    remoteData.value = {}
    error.value = cause instanceof Error
      ? cause.message
      : String(cause)
    emit('error', cause)
  }
  finally {
    if (sequence === requestSequence)
      loading.value = false
  }
}

watch(() => props.params, () => {
  if (props.request)
    load()
}, { deep: true })

watch(() => props.request, (next, previous) => {
  if (next && next !== previous)
    load()
})

onMounted(() => {
  if (props.request)
    load()
})

onBeforeUnmount(() => {
  activeController?.abort()
  requestSequence++
})

defineExpose({
  data: dataSource,
  error,
  load,
  loading,
  refresh: load,
})
</script>

<template>
  <section
    class="ud-pro-desc"
    :class="{
      'ud-pro-desc--bordered': bordered,
      'ud-pro-desc--vertical': layout === 'vertical',
      'ud-pro-desc--responsive': responsive,
    }"
    :style="rootStyle"
  >
    <header
      v-if="title || description || slots.extra"
      class="ud-pro-desc__header"
    >
      <div class="ud-pro-desc__heading">
        <h2
          v-if="title"
          class="ud-pro-desc__title"
        >
          {{ title }}
        </h2>
        <p
          v-if="description"
          class="ud-pro-desc__description"
        >
          {{ description }}
        </p>
      </div>
      <div
        v-if="slots.extra"
        class="ud-pro-desc__extra"
      >
        <slot name="extra" />
      </div>
    </header>

    <Spin
      class="ud-pro-desc__spin"
      :spinning="loading"
    >
      <p
        v-if="error"
        class="ud-pro-desc__error"
        role="alert"
      >
        {{ error }}
      </p>
      <dl
        v-else
        class="ud-pro-desc__list"
      >
        <div
          v-for="(item, index) in items"
          :key="item.key"
          class="ud-pro-desc__item"
          :style="{ '--ud-pro-desc-span': String(spanOf(item)) }"
        >
          <dt class="ud-pro-desc__label">
            {{ item.label }}
          </dt>
          <dd class="ud-pro-desc__value">
            <slot
              :name="`item-${item.key}`"
              :item="item"
              :value="valueOf(item)"
              :data="dataSource"
              :index="index"
            >
              <span
                v-if="isBlank(valueOf(item))"
                class="ud-pro-desc__empty"
              >{{ item.emptyText ?? emptyText }}</span>
              <Tag
                v-else-if="item.valueType === 'tag'"
                size="sm"
                :color="tagColorOf(item, valueOf(item), index)"
              >
                {{ formatValue(item, valueOf(item), index) }}
              </Tag>
              <span
                v-else
                class="ud-pro-desc__text"
              >{{ formatValue(item, valueOf(item), index) }}</span>
            </slot>
          </dd>
        </div>
      </dl>
    </Spin>
  </section>
</template>
